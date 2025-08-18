"use server"

import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { salaryComponentsSchema } from "@/schema/SalaryComponentsFormSchema"
import { DecimalToString } from "@/types/serializeTypes"
import { authOptions } from "@/utils/authOptions"
import { SalaryComponents, UserType } from "@prisma/client"
import { Decimal } from "@prisma/client/runtime/library"
import { getServerSession } from "next-auth"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { randomUUID } from "crypto"


export type serializedSalaryComponents = DecimalToString<SalaryComponents>

export const getAllSalaryComponents = async () => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    if (user.user.role != UserType.ADMIN && user.user.role != UserType.MANAGER) {
        return []
    }

    const prisma = getPrismaClient(user.user.tenantId as tenantId)

    const data = await prisma.salaryComponents.findMany({
        select: {
            id: true,
            name: true,
            short_name: true,
            type: true,
            formula: true,
            defaultValue: true
        }
    })

    const response: serializedSalaryComponents[] = []

    data.forEach((item) => {
        response.push({
            id: item.id,
            name: item.name,
            short_name: item.short_name,
            type: item.type,
            formula: item.formula,
            defaultValue: item.defaultValue?.toString() || "",
            created_at: new Date(),
            updated_at: null,
        })
    })

    return response
}

export const createSalaryComponent = async (form: z.infer<typeof salaryComponentsSchema>) => {

    const user = await getServerSession(authOptions);

    const { success, data } = salaryComponentsSchema.safeParse(form);

    if (!user) {
        throw new Error("User not authenticated");
    }

    if (!success) {
        throw new Error("Invalid Data");
    }

    if (user.user.role != UserType.ADMIN) {
        return false;
    }

    if (data.formula && data.default_value) {
        throw new Error("formula and default value cannot coexist")
    }
    if (!data.formula && !data.default_value) {
        throw new Error("formula or default value is required")
    }

    const allComponents = await getPrismaClient(user.user.tenantId as tenantId).salaryComponents.findMany()

    // check if the variable already in there
    allComponents.forEach((comp) => {
        if (comp.short_name === data.short_name) {
            throw new Error(`Short name ${comp.short_name} already exists`)
        }
    })

    allComponents.push({
        id: randomUUID(),
        name: data.name,
        short_name: data.short_name,
        type: data.type,
        formula: data.formula ?? null,
        defaultValue: data.default_value !== undefined ? new Decimal(data.default_value) : null,
        created_at: new Date(),
        updated_at: null,
    })

    // detect if there is a cycle in formulas
    if (detectCycleInFormula(allComponents)) {
        throw new Error("Cycle detected in formula")
    }

    const res = await getPrismaClient(user.user.tenantId as tenantId).salaryComponents.create({
        data: {
            name: data.name,
            short_name: data.short_name,
            type: data.type,
            formula: data.formula ?? null,
            defaultValue: data.default_value !== undefined ? new Decimal(data.default_value) : null
        }
    })

    revalidatePath("/branch-settings/salary")

    return !!res
}

type formulaMap = {
    [key: string]: string
}

function detectCycleInFormula(components: SalaryComponents[]) {
    const formulaMap: formulaMap = {};

    // build a map short_name => formula
    for (const comp of components) {
        if (comp.formula) {
            formulaMap[comp.short_name] = comp.formula;
        }
    }

    const graph: Record<string, string[]> = {};

    for (const [name, formula] of Object.entries(formulaMap)) {
        const deps = (formula.match(/\b[A-Z]+\b/g) || []) as string[];

        if (deps.includes(name)) {
            throw new Error(`Self dependency detected in formula: ${name}`);
        }

        graph[name] = deps;
    }

    // DFS
    const visited = new Set<string>();
    const inStack = new Set<string>();

    function hasCycle(node: string): boolean {
        if (inStack.has(node)) return true;
        if (visited.has(node)) return false;

        visited.add(node);
        inStack.add(node);

        const neighbors = graph[node] || [];
        for (const neighbor of neighbors) {
            if (hasCycle(neighbor)) {
                return true;
            }
        }

        inStack.delete(node);

        return false;
    }

    //Check all nodes
    for (const node of Object.keys(graph)) {
        if (hasCycle(node)) {
            return true; // Cycle found
        }
    }

    return false

}