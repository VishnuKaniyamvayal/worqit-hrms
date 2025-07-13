"use server"
import { Employee } from "@/types/employeeTable";
import { authOptions } from "@/utils/authOptions";
import { getServerSession } from "next-auth";
import { getPrismaClient } from "@/lib/prisma";
import { Decimal } from "@prisma/client/runtime/library";
import { tenantId } from "@/lib/tenants";

// Define the shape of the component data coming from the frontend
export type ComponentInput = {
  salary_component_id: string;
  amount?: Decimal;
  name?: string;
  short_name?: string
};

export const salaryAssign = async (
  employees: Employee[],
  componentsInput: ComponentInput[]
) => {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("User not authenticated");

  // Validate input
  if (!Array.isArray(employees) || employees.length === 0)
    throw new Error("No employees provided");
  if (!Array.isArray(componentsInput) || componentsInput.length === 0)
    throw new Error("No salary components provided");

  const client = getPrismaClient(session.user.tenantId as tenantId);
  const now = new Date();

  const summary = {
    assigned: 0,
    alreadyAssigned: 0,
    notFound: [] as string[],
    errors: [] as { employeeId: string; error: string }[],
  };

  // Fetch all component metadata (formula or not)
  const allComponentIds = componentsInput.map((c) => c.salary_component_id);
  const componentMetaMap = await client.salaryComponents.findMany({
    where: { id: { in: allComponentIds } },
  }).then((components) =>
    Object.fromEntries(components.map((c) => [c.id, { isFormula: !!c.formula }]))
  );

  for (const employee of employees) {
    try {
      // Verify employee exists
      const existingUser = await client.user.findUnique({
        where: { id: employee.id },
      });
      if (!existingUser) {
        summary.notFound.push(employee.employee_name);
        continue;
      }

      // Check if current active components exist
      const activeComponents = await client.userSalaryComponent.findMany({
        where: {
          user_id: employee.id,
          effective_to: null,
        },
      });

      if (activeComponents.length > 0) {
        summary.alreadyAssigned++;
        continue; // Skip reassignment
      }

      // End all previous active components (if any)
      await client.userSalaryComponent.updateMany({
        where: {
          user_id: employee.id,
          effective_to: null,
        },
        data: {
          effective_to: now,
        },
      });

      // Prepare new assignment data
      const newComponents = componentsInput.map((input) => {
        const meta = componentMetaMap[input.salary_component_id];
        if (!meta) {
          throw new Error(`Invalid salary_component_id: ${input.salary_component_id}`);
        }

        return {
          user_id: employee.id,
          salary_component_id: input.salary_component_id,
          amount: meta.isFormula ? null : input.amount ?? new Decimal(0),
          isFormula: meta.isFormula,
          effective_from: now,
          effective_to: null,
        };
      });

      // Assign new components
      await client.userSalaryComponent.createMany({ data: newComponents });

      summary.assigned++;
      // eslint-disable-next-line
    } catch (err: any) {
      summary.errors.push({
        employeeId: employee.id,
        error: err.message || "Unknown error",
      });
    }
  }

  // Final summary
  return {
    success: true,
    message: "Salary assignment process completed.",
    summary,
    alert:
      summary.notFound.length || summary.alreadyAssigned || summary.errors.length
        ? `Partial assignment: \n
  - Assigned: ${summary.assigned} \n
  - Already had components: ${summary.alreadyAssigned} \n
  - Not found: ${summary.notFound.length} \n
  - Errors: ${summary.errors.length} \n`
        : `Successfully assigned components to all ${summary.assigned} employees.`,
  };
};
