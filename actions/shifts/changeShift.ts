"use server"

import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { authOptions } from "@/utils/authOptions"
import { UserType } from "@prisma/client"
import { getServerSession } from "next-auth"


export const createShiftAssignment = async (shiftId: string, userId: string) => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("Not authenticated")
    }

    if (user.user.role != UserType.ADMIN && user.user.role != UserType.MANAGER) {
        throw new Error("Not Authorized")
    }
    const client = getPrismaClient(user.user.tenantId as tenantId)

    const isAlreadyCreated = await client.userShiftAssignment.findMany({
        where: {
            user_id: userId,
            effective_to: null
        }
    })
    if (isAlreadyCreated.length > 0) {
        throw new Error("Shift already assigned to the user")
    }

    const newShift = await client.shift.findUnique({
        where: {
            id: shiftId
        }
    })

    const employee = await client.user.findUnique({
        where: {
            id: userId
        }
    })

    if (newShift?.branch_id != employee?.branch_id) {
        throw new Error("Branch mismatch")
    }

    // create new shift assignment
    const result = await client.userShiftAssignment.create({
        data: {
            user_id: userId,
            effective_from: new Date(),
            effective_to: null,
            created_at: new Date(),
            shift_id: shiftId,
        }
    })

    return !!result
}

export const changeShift = async (shiftId: string, userId: string) => {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("Not authenticated")
    }

    if (user.user.role != UserType.ADMIN && user.user.role != UserType.MANAGER) {
        throw new Error("Not Authorized")
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    const currentAssignment = await client.userShiftAssignment.findFirst({
        where: {
            user_id: userId,
            effective_to: null
        },
        orderBy: {
            created_at: "desc"
        }
    })

    if (!currentAssignment?.shift_id) {
        throw new Error("Shift not assigned")
    }

    // check if the shift is same as before
    if (currentAssignment?.shift_id == shiftId) {
        throw new Error("Shift not updated")
    }


    const newShift = await client.shift.findUnique({
        where: {
            id: shiftId
        }
    })

    const employee = await client.user.findUnique({
        where: {
            id: userId
        }
    })

    if (newShift?.branch_id != employee?.branch_id) {
        throw new Error("Branch mismatch")
    }


    // update current assignment
    const result = client.$transaction([

        // update the usershift
        client.userShiftAssignment.update({
            where: { id: currentAssignment?.id }, data: {
                effective_to: new Date()
            }
        }),

        // create new shift assignment
        client.userShiftAssignment.create({
            data: {
                user_id: userId,
                effective_from: new Date(),
                effective_to: null,
                created_at: new Date(),
                shift_id: shiftId,
            }
        })

    ])

    return !!result
}