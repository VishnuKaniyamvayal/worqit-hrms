"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { designationFormSchema } from "@/schema/designationFormSchema";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";


export async function AddDesignation(values: z.infer<typeof designationFormSchema>) {
    const { success, data } = designationFormSchema.safeParse(values)

    const user = await getServerSession(authOptions);

    if (!success) {
        throw new Error("Invalid Data")
    }

    // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }
    // role validation
    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }
    if (user.user.role == UserType.MANAGER && data.branch !== user.user.branchId) {
        throw new Error("Not authorized");
    }

    const response = await getPrismaClient(user.user.tenantId as tenantId).designation.create({
        data: {
            designation: data.designation,
            branch_id: data.branch
        }
    })

    if (!response) {
        throw new Error("Something went Wrong");
    }

    return response
}

export async function getAllDesignations(branch_id?: string) {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }
    let condition = {}
    if (user.user.role == UserType.MANAGER || branch_id) {
        condition = {
            where: {
                branch_id: branch_id || user.user.branchId
            },
            include: {
                branch: true
            }
        }
    }
    else if (user.user.role == UserType.ADMIN) {
        condition = {
            include: {
                branch: true
            }
        }
    }
    else {
        return []
    }
    return await getPrismaClient(user?.user.tenantId as tenantId).designation.findMany(condition);
}