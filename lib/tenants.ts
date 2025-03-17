export const tenants = {
    test: {
        name: "Test client",
        dbUrl: process.env.DATABASE_URL_TEST
    },
    sntech: {
        name: "SN Tech Software Solutions",
        dbUrl: process.env.DATABASE_URL_SNTECH
    }
}
export type tenant = typeof tenants[keyof typeof tenants]
export type tenantId = keyof typeof tenants