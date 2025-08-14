import { PrismaClient } from "@prisma/client";
import { tenants, tenantId } from "./tenants";

// Global prisma clients object with connection tracking
const prismaClients: Record<tenantId, {
    client: PrismaClient,
    lastUsed: number
}> = {} as Record<tenantId, {
    client: PrismaClient,
    lastUsed: number
}>;

// Connection management constants
const MAX_CLIENTS = 50; // Maximum number of concurrent connections
const CONNECTION_TIMEOUT = 5 * 60 * 1000; // 5 minutes in milliseconds

// Clean up unused connections periodically
setInterval(() => {
    const now = Date.now();
    const tenantIds = Object.keys(prismaClients) as tenantId[];

    for (const id of tenantIds) {
        const clientData = prismaClients[id];
        if (now - clientData.lastUsed > CONNECTION_TIMEOUT) {
            // Disconnect if connection is idle for too long
            if (!prismaClients[id]) continue;
            clientData.client.$disconnect();
            //eslint-disable-next-line
            delete (prismaClients as any)[id];
        }
    }
}, 60 * 3000); // Check every 3 minute

export function getPrismaClient(tenantId: tenantId) {
    // Enforce connection limit by disconnecting least recently used connections
    if (!prismaClients[tenantId]) {
        const tenantIds = Object.keys(prismaClients) as tenantId[];
        if (tenantIds.length >= MAX_CLIENTS) {
            // Find least recently used connection
            let oldestId: tenantId | null = null;
            let oldestTime = Infinity;

            for (const id of tenantIds) {
                if (prismaClients[id].lastUsed < oldestTime) {
                    oldestTime = prismaClients[id].lastUsed;
                    oldestId = id;
                }
            }

            // Disconnect the oldest connection
            if (oldestId) {
                prismaClients[oldestId].client.$disconnect();
                //eslint-disable-next-line
                delete (prismaClients as any)[oldestId];
            }
        }

        // Create new client
        prismaClients[tenantId] = {
            client: new PrismaClient({
                datasources: {
                    db: {
                        url: tenants[tenantId].dbUrl
                    }
                },
                log: ['error'] // Add logging for errors
            }),
            lastUsed: Date.now()
        };
    } else {
        // Update last used timestamp
        prismaClients[tenantId].lastUsed = Date.now();
    }

    return prismaClients[tenantId].client;
}