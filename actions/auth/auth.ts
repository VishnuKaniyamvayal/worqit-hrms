"use server"

import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { headers } from "next/headers"

// interface creadentials {
//     userName: String,
//     password: String
// }

export async function login() {

    const requestHeaders = headers()
    const tenantId = requestHeaders.get('x-tenant') as tenantId
    const prisma = getPrismaClient(tenantId)
    const data = await prisma.user.findMany().then(data => data)
}