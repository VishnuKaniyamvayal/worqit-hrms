import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { authOptions } from "@/utils/authOptions"
import { UserType } from "@prisma/client"
import { getServerSession } from "next-auth"

export const getAdminUsers = async () => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    if (user.user.role != UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        return []
    }
    let condition: any
    if (user.user.role == UserType.ADMIN) {
        condition = {
            where: {
                OR: [
                    {
                        role: UserType.ADMIN
                    },
                    {
                        role: UserType.MANAGER
                    },
                ]
            },
            select: {
                id: true
            }
        }
    }
    else {
        condition = {
            where: {
                OR: [
                    {
                        role: UserType.ADMIN
                    },
                    {
                        role: UserType.MANAGER
                    },

                ],
                branch_id: user.user.branchId
            }
        }
    }

    return getPrismaClient(user.user.tenantId as tenantId).user.findMany({
        where: {
            OR: [
                {
                    user_type: {
                        equals: UserType.ADMIN
                    }
                },
                {
                    user_type: {
                        equals: UserType.MANAGER
                    }
                },
            ]
        },
        select: {
            id: true,
            employee_name: true,
            branch: true,
            user_type: true,
            designation: true,
        }
    })
}