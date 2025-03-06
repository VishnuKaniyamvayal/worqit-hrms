"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export const getEmployeeById = async (id: string) => {
    const user = await getServerSession(authOptions);

    if (!user) {
        throw new Error("User not authenticated")
    }

    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    const userData = await getPrismaClient(user.user.tenantId as tenantId).user.findUnique({
        where: {
            id
        },
        include: {
            Address: true,
            bank_details: true,
            designation: true,
            identity: true,
            branch: true
        }
    })

    return userData

}

export const getAllEmployees = async () => {

    const user = await getServerSession(authOptions);

    if (!user) {
        throw new Error("User not authenticated");
    }

    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    const data = await getPrismaClient(user.user.tenantId as tenantId).user.findMany({
        select: {
            id: true,
            employee_id: true,
            profile: true,
            employee_name: true,
            email: true,
            mobile_number: true,
            date_of_joining: true,
            user_type: true,
            branch_id: true,
            designation: true
        },
    })

    if (!data || data.length === 0) {
        return []; // Return empty array instead of throwing error
    }

    revalidatePath('/employees');

    return data
}