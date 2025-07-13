"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";

export async function getAttendanceByUserId(userId: string, month: number, year: number) {
    const user = await getServerSession(authOptions);

    if (!user) {
        throw new Error("User not authenticated");
    }
    // eslint-disable-next-line
    let condition: any
    if (user.user.role == UserType.ADMIN || user.user.role == UserType.MANAGER) {
        condition = {
            where: {
                user_id: userId,
            },
            orderBy: [
                {
                    created_at: "asc"
                }
            ],
        }
    }
    else if (userId === user.user.id) {
        condition = {
            where: {
                user_id: userId
            },
            orderBy: [
                {
                    created_at: "asc"
                }
            ],
            take: 65
        }
    }
    else {
        return []
    }
    const response = await getPrismaClient(user.user.tenantId as tenantId).attendance.findMany(condition);
    return response
}

var lastday = function (y: number, m: number) {
    return new Date(y, m + 1, 0).getDate();
}