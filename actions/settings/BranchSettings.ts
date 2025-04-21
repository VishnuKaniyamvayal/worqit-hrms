"use server"

import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { branchSettingsFormSchema } from "@/schema/BranchSettingsFormSchema"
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
        }
    }
    else {
        condition = {
            where: {
                OR: [
                    {

                        AND: [
                            {
                                branch_id: {
                                    equals: user.user.branchId
                                }
                            },
                            {
                                user_type: {
                                    equals: UserType.MANAGER
                                }
                            },

                        ]
                    },
                    {
                        user_type: {
                            equals: UserType.ADMIN
                        }
                    }
                ],
            },
            select: {
                id: true,
                employee_name: true,
                branch: true,
                user_type: true,
                designation: true,
            }
        }
    }

    return await getPrismaClient(user.user.tenantId as tenantId).user.findMany(condition)
}

export const getSettingsByBranchId = async (id: string) => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }
    let condition: any
    if ((user.user.role == UserType.ADMIN) || user.user.role == UserType.MANAGER && user.user.branchId == id || user.user.role == UserType.EMPLOYEE && user.user.branchId == id) {
        condition = {
            where: {
                branch_id: id
            }
        }
    }
    else {
        return null
    }

    return await getPrismaClient(user.user.tenantId as tenantId).branchSettings.findUnique(condition)
}

export const updatebranchSettings = async (form: any) => {

    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated")
    }

    const { success, data, error } = branchSettingsFormSchema.safeParse(form)

    if (!success) {
        throw new Error(error.message)
    }

    data.leave_request_order.forEach(async (item) => {
        const userData = await getPrismaClient(user.user.tenantId as tenantId).user.findUnique({
            where: {
                id: item
            },
            select: {
                branch_id: true
            }
        })

        if (userData?.branch_id != data.branch_id) {
            throw new Error("leave request order approvers should be of same branch")
        }
    })

    data.leave_request_order_emergency.forEach(async (item) => {
        const userData = await getPrismaClient(user.user.tenantId as tenantId).user.findUnique({
            where: {
                id: item
            },
            select: {
                branch_id: true
            }
        })

        if (userData?.branch_id != data.branch_id) {
            throw new Error("leave request order approvers should be of same branch")
        }
    })

    let condition: any = {}
    if (user.user.role == UserType.ADMIN) {
        condition = {
            where: {
                branch_id: data.branch_id
            },
            data
        }
    }
    else if (user.user.branchId == data.branch_id && user.user.role == UserType.MANAGER) {
        condition = {
            where: {
                branch_id: data.branch_id,
            }
        }
    }
    else {
        return false
    }
    let res = await getPrismaClient(user.user.tenantId as tenantId).branchSettings.update(condition)

    return !!res

}