import 'next-auth'
import { UserType } from '@prisma/client'

declare module 'next-auth' {
    interface User {
        role: UserType
        employeeId: string
        tenantId: string
        branchId: string
    }

    interface Session {
        user: User & {
            role: UserType
            employeeId: string
            tenantId: string
            branchId: string
        }
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        role: UserType
        employeeId: string
        tenantId: string
        branchId: string
    }
}