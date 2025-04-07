"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";

export async function getAllBranches() {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("Not Authenticated")
    }

    if (user.user.role != UserType.ADMIN) {
        return []
    }

    return getPrismaClient(user.user.tenantId as tenantId).branch.findMany()
}

