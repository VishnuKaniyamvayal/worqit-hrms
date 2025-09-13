import { AuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { getPrismaClient } from '@/lib/prisma'
import { tenantId } from '@/lib/tenants'
import { headers } from 'next/headers'
import bcrypt from "bcrypt"

const MAXAGE = 3 * 24 * 60 * 60

export const authOptions: AuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    jwt: {
        maxAge: MAXAGE, // seconds
    },
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },

            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }
                // Get tenant from header
                const tenant = headers().get('host')?.split('.')[0] as tenantId
                const prisma = getPrismaClient(tenant)
                const user = await prisma.user.findUnique({
                    where: { email: credentials.email, is_active: true },
                    include: {
                        designation: true
                    }
                })
                if (!user) return null
                // const hashedPassword = String(bcrypt.hashSync(credentials.password, 10))
                // const password = String(user.password)
                const isValid = await bcrypt.compare(credentials.password, user.password)
                // console.log(hashedPassword)
                if (!isValid) return null
                const userData = {
                    id: user.id,
                    email: user.email,
                    name: user.employee_name,
                    role: user.user_type,
                    employeeId: user.employee_id,
                    tenantId: tenant,
                    branchId: user.branch_id as string
                }
                return userData
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.role = user.role
                token.employeeId = user.employeeId
                token.tenantId = user.tenantId
                token.branchId = user.branchId
            }
            return token
        },
        // Add session callback to include custom fields
        async session({ session, token }) {
            session.user.id = token.id as string
            session.user.role = token.role;
            session.user.employeeId = token.employeeId;
            session.user.tenantId = token.tenantId;
            session.user.branchId = token.branchId;
            return session;
        }
    },
    session: {
        strategy: "jwt",
        maxAge:MAXAGE
    },
    pages: {
        signIn: '/login',
    }
}