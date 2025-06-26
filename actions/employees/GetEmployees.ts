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


    let branch_id_condition

    if (user.user.role == UserType.MANAGER) {
        branch_id_condition = {
            branch_id: user.user.branchId
        }
    }
    else {
        branch_id_condition = {}
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    const currentShiftAssignment = await client.userShiftAssignment.findFirst({
        where: {
            user_id: id,
            effective_to: null
        },
        orderBy: {
            created_at: "desc"
        },
        include: {
            shift: true
        }
    })

    const userData = await client.user.findUnique({
        where: {
            id,
            ...branch_id_condition,
            is_active: true
        },
        include: {
            Address: true,
            bank_details: true,
            designation: true,
            identity: true,
            branch: true
        }
    })

    return { userData, shiftName: currentShiftAssignment?.shift.shift_name }

}

export const getMyProfile = async () => {
    const user = await getServerSession(authOptions);
    if (!user) {
        throw new Error("User not authenticated")
    }
    const id = user.user.id
    const client = getPrismaClient(user.user.tenantId as tenantId)
    const currentShiftAssignment = await client.userShiftAssignment.findFirst({
        where: {
            user_id: id,
            effective_to: null
        },
        orderBy: {
            created_at: "desc"
        },
        include: {
            shift: true
        }
    })
    const userData = await client.user.findUnique({
        where: {
            id: id,
            branch_id: user.user.branchId,
            is_active: true
        },
        include: {
            Address: true,
            bank_details: true,
            designation: true,
            identity: true,
            branch: true
        }
    })

    return { userData, shiftName: currentShiftAssignment?.shift.shift_name }

}

export const getAllEmployees = async () => {

    const user = await getServerSession(authOptions);

    if (!user) {
        throw new Error("User not authenticated");
    }

    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }
    let branch_id_condition

    if (user.user.role == UserType.MANAGER) {
        branch_id_condition = {
            branch_id: user.user.branchId
        }
    }
    else {
        branch_id_condition = {}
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
            branch: true,
            designation: true,

        },
        where: {
            ...branch_id_condition,
            is_active: true,
        }
    })

    if (!data || data.length === 0) {
        return [];
    }

    revalidatePath('/employees');

    return data
}

export const getAllTemp = async () => {
    const user = await getServerSession(authOptions);
    if (!user) {
        throw new Error("User not authenticated");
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
            branch: true,
            designation: true,

        },
        where: {
            is_active: true,
        }
    })

    if (!data || data.length === 0) {
        return [];
    }

    return data
}