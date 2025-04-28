"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { shiftFromSchema } from "@/schema/ShiftFromSchema";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export async function AddShifts(values: z.infer<typeof shiftFromSchema>) {
    const { success, data } = shiftFromSchema.safeParse(values)

    const user = await getServerSession(authOptions);

    if (!success) {
        throw new Error("Invalid Data")
    }

    if (!user) {
        throw new Error("User not authenticated");
    }

    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    if (user.user.role == UserType.MANAGER && data.branch !== user.user.branchId) {
        throw new Error("Not authorized");
    }

    const response = await getPrismaClient(user.user.tenantId as tenantId).shift.create({
        data: {
            shift_name: data.shift_name,
            shift_start: data.shift_start,
            shift_end: data.shift_end,
            branch_id: data.branch
        }
    })

    if (!response) {
        throw new Error("Something went Wrong");
    }

    return response
}



export async function getAllShifts() {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }
    let condition = {}
    if (user.user.role == UserType.MANAGER) {
        condition = {
            where: {
                branch_id: user.user.branchId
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
    return await getPrismaClient(user?.user.tenantId as tenantId).shift.findMany(condition);
}

export async function getAllShiftsTemp() {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    return await getPrismaClient(user?.user.tenantId as tenantId).shift.findMany({
        include: {
            branch: true
        }
    });
}

export async function getShiftsByBranchId(userId: string) {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    const branchId = (await getPrismaClient(user.user.tenantId as tenantId).user.findUnique({
        where: {
            id: userId
        },
        select: {
            branch_id: true
        }
    }))?.branch_id

    return await getPrismaClient(user?.user.tenantId as tenantId).shift.findMany({
        where: {
            branch_id: branchId
        },
        include: {
            branch: true
        }
    });
}