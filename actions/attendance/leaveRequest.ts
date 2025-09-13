"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { leaveRequestSchema } from "@/schema/LeaveRequestSchema";
import { authOptions } from "@/utils/authOptions";
import { availableCls, getAvailableCls } from "@/utils/clLogics";
import { BranchSettings, LeaveRequestStatus, UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export const createLeaveRequest = async (form: z.infer<typeof leaveRequestSchema>) => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated");
    }

    const { success, data } = leaveRequestSchema.safeParse(form)

    if (!success) {
        throw new Error("Invalid Data")
    }

    if (data.from_date > data.to_date) {
        throw new Error("From date cannot be greater than to date")
    }

    const client = getPrismaClient(user.user.tenantId as tenantId);

    const settings = await client.branchSettings.findUnique({
        where: {
            branch_id: user.user.branchId
        }
    })

    if (!settings?.leave_request_order || !Array.isArray(settings.leave_request_order) || settings.leave_request_order.length === 0) {
        throw new Error("Leave request order is not configured");
    }

    if (!settings?.leave_request_order_emergency || !Array.isArray(settings.leave_request_order_emergency) || settings.leave_request_order_emergency.length === 0) {
        throw new Error("Emergency leave request order is not configured");
    }

    let firstApprover: string
    if (data.isEmergency) {
        firstApprover = settings?.leave_request_order[0] as string
    }

    else {
        firstApprover = settings?.leave_request_order_emergency[0] as string
    }
    data.from_date.setHours(0, 0, 1, 0)
    data.to_date.setHours(23, 59, 59, 999)
    if (data.is_one_day && data.from_date.toLocaleDateString() != data.to_date.toLocaleDateString()) {
        throw new Error("")
    }
    if (data.is_half_day && !data.is_one_day) {
        throw new Error("Data error")
    }
    if (data.is_half_day && !data.half_time) {
        throw new Error("Data error")
    }

    // check if already pending or accepted leave in date range
    const overLappingRequest = await client.leaveRequest.findFirst({
        where: {
            from_date: {
                lte: data.to_date,
            },
            to_date: {
                gte: data.from_date,
            },
            status: {
                notIn: [LeaveRequestStatus.CANCELLED, LeaveRequestStatus.REJECTED]
            }
        }
    })

    if (!!overLappingRequest) {
        throw new Error("You already have a leave request in this date range")
    }


    // check the cl limit
    const clConfig: availableCls = getAvailableCls(settings.casual_leave_months, settings.casual_leave_per_unit)
    // get the users approved leave requests within this span
    const usersApprovedLeaveRequests = await client.leaveRequest.findMany({
        where: {
            user_id: user.user.id,
            status: {
                equals: LeaveRequestStatus.APPROVED
            },
            AND: [
                { from_date: { lte: clConfig.spanEnd } },
                { to_date: { gte: clConfig.spanStart } }
            ]
        },
        select: {
            from_date: true,
            to_date: true
        }
    });

    // count total leave days within this span
    let totalTakenLeaves = 0;
    for (const leave of usersApprovedLeaveRequests) {
        const start = new Date(Math.max(leave.from_date.getTime(), clConfig.spanStart.getTime()));
        const end = new Date(Math.min(leave.to_date.getTime(), clConfig.spanEnd.getTime()));
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        totalTakenLeaves += days;
    }

    await client.leaveRequest.create({
        data: {
            from_date: data.from_date,
            to_date: data.to_date,
            user_id: user.user.id,
            reason: data.reason,
            branch_id: user.user.branchId,
            isEmergency: data.isEmergency,
            status: LeaveRequestStatus.PENDING,
            is_approved: false,
            is_casual_leave: clConfig.availableLeaves > totalTakenLeaves,
            current_approver_id: firstApprover,
            half_day: data.is_half_day,
            half_time: data.is_half_day ? data.half_time : "",
            approved_by: []
        }
    })
}

export const getMyLeaveRequests = async () => {
    const user = await getServerSession(authOptions)
    if (!user) {
        throw new Error("User not authenticated");
    }

    const settings = await getPrismaClient(user.user.tenantId as tenantId).branchSettings.findUnique({
        where: {
            branch_id: user.user.branchId
        }
    })

    const dateFromNow = new Date()

    dateFromNow.setDate(dateFromNow.getDate() - (settings?.casual_leave_months || 2))

    return getPrismaClient(user.user.tenantId as tenantId).leaveRequest.findMany({
        where: {
            user_id: user.user.id,
            branch_id: user.user.branchId,
            created_at: {
                gte: dateFromNow
            }
        },
        include: {
            branch: true
        }
    })
}

export const getMyApprovalQueue = async () => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User Not Authenticated")
    }
    if (user.user.role == UserType.EMPLOYEE) {
        return []
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    return client.leaveRequest.findMany({
        where: {
            current_approver_id: user.user.id,
            status: LeaveRequestStatus.PENDING
        },
        include: {
            branch: true,
            user: true
        }
    })
}

export const ApproveLeaveRequest = async (id: string) => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User Not Authenticated")
    }
    const client = getPrismaClient(user.user.tenantId as tenantId)

    // get the next approver
    const settings = await client.branchSettings.findUnique({
        where: {
            branch_id: user.user.branchId
        }
    })

    const leaveRequest = await client.leaveRequest.findUnique({
        where: {
            id: id
        }
    })

    if (leaveRequest?.status != LeaveRequestStatus.PENDING) {
        throw new Error("Leave request is not pending")
    }

    let approversList: string[]
    if (leaveRequest?.isEmergency) {
        approversList = settings?.leave_request_order_emergency as string[]
    }
    else {
        approversList = settings?.leave_request_order as string[]
    }

    // check the where the approver is
    const approverIndex = approversList.indexOf(user.user.id)
    if (approverIndex == -1) {
        throw new Error("You are not authorized to approve this leave request")
    }

    const newApprovedBy = leaveRequest?.approved_by as string[]
    newApprovedBy?.push(user.user.id)

    // check if he is the last approver
    if (approverIndex == approversList.length - 1) {
        await client.leaveRequest.update({
            where: {
                id: id
            },
            data: {
                status: LeaveRequestStatus.APPROVED,
                is_approved: true,
                approved_by: newApprovedBy
            }
        })
    }
    else {
        await client.leaveRequest.update({
            where: {
                id: id
            },
            data: {
                current_approver_id: approversList[approverIndex + 1],
                approved_by: newApprovedBy
            }
        })
    }
}

export const rejectRequest = async (id: string) => {
    const user = await getServerSession(authOptions)

    if (!user) {
        throw new Error("User not authenticated");
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    const leaveRequest = await client.leaveRequest.findUnique({
        where: {
            id: id
        }
    })

    if (leaveRequest?.current_approver_id != user.user.id) {
        throw new Error("Bad Request");
    }

    // update status
    await client.leaveRequest.update({
        where: {
            id: id
        },
        data: {
            status: LeaveRequestStatus.REJECTED
        }
    })

}

export const cancelRequest = async (id: string) => {
    const user = await getServerSession(authOptions)
    if (!user) {
        throw new Error("User not authenticated");
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    const leaveRequest = await client.leaveRequest.findUnique({
        where: {
            id: id
        }
    })


    if (leaveRequest?.user_id != user.user.id) {
        throw new Error("Bad request")
    }

    await client.leaveRequest.update({
        where: {
            id: id
        },
        data: {
            status: LeaveRequestStatus.CANCELLED
        }
    })

}

export const getTotalTakenCls = async () => {
    const user = await getServerSession(authOptions)
    if (!user) {
        throw new Error("User not authenticated");
    }

    const client = getPrismaClient(user.user.tenantId as tenantId)

    const settings = (await client.branchSettings.findUnique({
        where: {
            branch_id: user.user.branchId
        }
    })) as BranchSettings

    // check the cl limit
    const clConfig: availableCls = getAvailableCls(settings.casual_leave_months, settings.casual_leave_per_unit)
    // get the users approved leave requests within this span
    const usersApprovedLeaveRequests = await client.leaveRequest.findMany({
        where: {
            user_id: user.user.id,
            status: {
                equals: LeaveRequestStatus.APPROVED
            },
            AND: [
                { from_date: { lte: clConfig.spanEnd } },
                { to_date: { gte: clConfig.spanStart } }
            ]
        },
        select: {
            from_date: true,
            to_date: true
        }
    });

    // count total leave days within this span
    let totalTakenLeaves = 0;
    for (const leave of usersApprovedLeaveRequests) {
        const start = new Date(Math.max(leave.from_date.getTime(), clConfig.spanStart.getTime()));
        const end = new Date(Math.min(leave.to_date.getTime(), clConfig.spanEnd.getTime()));
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        totalTakenLeaves += days;
    }

    return totalTakenLeaves
}