export const tenants = {
    sntech: {
        name: "SN Tech Software Solutions",
        dbUrl: process.env.DATABASE_URL_SNTECH
    }
}
export type tenant = typeof tenants[keyof typeof tenants]
export type tenantId = keyof typeof tenants