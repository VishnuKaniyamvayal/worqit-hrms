import { PrismaClient } from "@prisma/client";
import { tenants, tenantId } from "./tenants";

const prismaClients: Record<tenantId, PrismaClient> = {} as Record<tenantId, PrismaClient>

export function getPrismaClient(tenantId: tenantId) {

    if (!prismaClients[tenantId]) {
        prismaClients[tenantId] = new PrismaClient({
            datasources: {
                db: {
                    url: tenants[tenantId].dbUrl
                }
            }
        })
    }
    return prismaClients[tenantId]
}