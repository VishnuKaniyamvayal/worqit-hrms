import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions";
import { getServerSession } from "next-auth";

export async function getAllDesignations() {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    return await getPrismaClient(user?.user.tenantId as tenantId)
}