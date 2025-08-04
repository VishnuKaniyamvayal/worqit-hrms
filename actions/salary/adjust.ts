"use server";

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { AdjustAssignSchema } from "@/schema/adjustAssign"; // Make sure this path is correct
import { authOptions } from "@/utils/authOptions";
import { AdjustmentType, SalaryProcessStatus, UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export default async function AdjustSalary(form: z.infer<typeof AdjustAssignSchema>) {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
        throw new Error("User not authenticated");
    }
    if (session.user.role !== UserType.ADMIN && session.user.role !== UserType.MANAGER) {
        throw new Error("User not authorized to perform this action");
    }

    const { success, data } = AdjustAssignSchema.safeParse(form);
    if (!success) {
        throw new Error("Invalid form data provided");
    }

    const client = getPrismaClient(session.user.tenantId as tenantId);

    // Use a transaction to ensure all or nothing is created
    const response = await client.$transaction(async (prisma) => {
        // 1. Verify that all salary history records exist and belong to the user who processed them.
        const salaryHistories = await prisma.salaryHistory.findMany({
            where: {
                id: {
                    in: data.salaryHistoryIds,
                },
                processed_by_id: session.user.id,
                status: SalaryProcessStatus.GENERATED
            },
            select: {
                id: true // We only need the ID to confirm existence
            }
        });

        if (salaryHistories.length !== data.salaryHistoryIds.length) {
            throw new Error("One or more salary history records could not be found.");
        }

        // 2. Prepare the data for bulk creation
        const adjustmentsToCreate = data.salaryHistoryIds.map(historyId => ({
            description: data.description,
            type: data.type,
            amount: data.amount,
            category_id: data.category,
            created_by_id: session.user.id,
            salary_history_id: historyId,
        }));

        // 3. Create all adjustments in a single, efficient database call
        const creationResult = await prisma.salaryAdjustment.createMany({
            data: adjustmentsToCreate,
        });

        // You might also want to update the net_pay on each SalaryHistory record here
        // For example:
        const amountToAdjust = data.type === AdjustmentType.ADDITION ? data.amount : -data.amount;

        await prisma.salaryHistory.updateMany({
            where: {
                id: { in: data.salaryHistoryIds }
            },
            data: {
                additional_amount: { increment: amountToAdjust },
                net_pay: { increment: amountToAdjust }
            }
        });

        return creationResult;
    });

    return response;
}