"use server"

import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { authOptions } from "@/utils/authOptions"
import { UserType } from "@prisma/client"
import { getServerSession } from "next-auth"

export async function getAllShiftsByUserId(id: string) {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    if (user.user.role != UserType.ADMIN && user.user.role != UserType.MANAGER) {
        return []
    }

    return await getPrismaClient(user?.user.tenantId as tenantId).userShiftAssignment.findMany({
        where: {
            user_id: id
        },
        orderBy: {
            created_at: "desc"
        },
        include: {
            shift: true
        }
    });
}