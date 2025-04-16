"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { leaveRequestSchema } from "@/schema/LeaveRequestSchema";
import { authOptions } from "@/utils/authOptions";
import { LeaveRequestStatus } from "@prisma/client";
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
    data.from_date.setHours(1, 0, 0, 0)
    data.to_date.setHours(1, 0, 0, 0)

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
            current_approver_id: firstApprover,
            approved_by: []
        }
    })
}