"use server";

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { leaveRequestSchema } from "@/schema/LeaveRequestSchema";
import { authOptions } from "@/utils/authOptions";
import { availableCls, getAvailableCls } from "@/utils/clLogics";
import { getDaysBetween } from "@/utils/numbers";
import {
  BranchSettings,
  LeaveRequestStatus,
  UserType,
} from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export const createLeaveRequest = async (
  form: z.infer<typeof leaveRequestSchema>
) => {
  console.log("=== SERVER ACTION START ===");
  console.log("Raw form data received:");
  console.log("from_date:", form.from_date);
  console.log("to_date:", form.to_date);
  console.log("from_date type:", typeof form.from_date);
  console.log("to_date type:", typeof form.to_date);
  
  if (form.from_date instanceof Date) {
    console.log("from_date ISO:", form.from_date.toISOString());
    console.log("from_date local string:", form.from_date.toString());
  }
  if (form.to_date instanceof Date) {
    console.log("to_date ISO:", form.to_date.toISOString());
    console.log("to_date local string:", form.to_date.toString());
  }

  const user = await getServerSession(authOptions);

  if (!user) {
    return { success: false, message: "User not authenticated" };
  }

  const { success, data } = leaveRequestSchema.safeParse(form);

  if (!success) {
    console.log("Schema validation failed:", success);
    return { success: false, message: "Invalid Data" };
  }

  console.log("After schema validation:");
  console.log("data.from_date:", data.from_date);
  console.log("data.to_date:", data.to_date);
  if (data.from_date instanceof Date) {
    console.log("data.from_date ISO:", data.from_date.toISOString());
  }
  if (data.to_date instanceof Date) {
    console.log("data.to_date ISO:", data.to_date.toISOString());
  }

  if (data.from_date > data.to_date) {
    return {
      success: false,
      message: "From date cannot be greater than to date",
    };
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  const settings = await client.branchSettings.findUnique({
    where: {
      branch_id: user.user.branchId,
    },
  });

  if (
    !settings?.leave_request_order ||
    !Array.isArray(settings.leave_request_order) ||
    settings.leave_request_order.length === 0
  ) {
    return { success: false, message: "Leave request order is not configured" };
  }

  if (
    !settings?.leave_request_order_emergency ||
    !Array.isArray(settings.leave_request_order_emergency) ||
    settings.leave_request_order_emergency.length === 0
  ) {
    return {
      success: false,
      message: "Emergency leave request order is not configured",
    };
  }

  let firstApprover: string;
  if (data.isEmergency) {
    firstApprover = settings?.leave_request_order_emergency[0] as string;
  } else {
    firstApprover = settings?.leave_request_order[0] as string;
  }

  // CRITICAL: Create dates preserving the selected date without timezone conversion
  const fromDate = new Date(data.from_date);
  fromDate.setHours(0, 0, 1, 0); // Set to start of day in server timezone
  
  const toDate = new Date(data.to_date);
  toDate.setHours(23, 59, 59, 999); // Set to end of day in server timezone

  console.log("Final dates that will be saved to DB:");
  console.log("fromDate:", fromDate);
  console.log("toDate:", toDate);
  console.log("fromDate ISO:", fromDate.toISOString());
  console.log("toDate ISO:", toDate.toISOString());

  if (
    data.is_one_day &&
    data.from_date.toLocaleDateString() != data.to_date.toLocaleDateString()
  ) {
    return {
      success: false,
      message: "For one day leaves from date and to date should be same",
    };
  }
  if (data.is_half_day && !data.is_one_day) {
    return { success: false, message: "Data error" };
  }
  if (data.is_half_day && !data.half_time) {
    return { success: false, message: "Data error" };
  }

  // check if already pending or accepted leave in date range
  const overLappingRequest = await client.leaveRequest.findFirst({
    where: {
      user_id: user.user.id,
      from_date: {
        lte: toDate,
      },
      to_date: {
        gte: fromDate,
      },
      status: {
        notIn: [LeaveRequestStatus.CANCELLED, LeaveRequestStatus.REJECTED],
      },
    },
  });
  if (!!overLappingRequest) {
    return {
      success: false,
      message: "You already have a leave request in this date range",
    };
  }
  
  // get the users date of joining
  const usersDateofJoining = await client.user.findFirst({
    where: {
      id: user.user.id,
    },
    select: {
      date_of_joining: true,
    },
  });
  
  // check the cl limit
  const clConfig: availableCls = getAvailableCls(
    settings.casual_leave_months,
    settings.casual_leave_per_unit,
    usersDateofJoining?.date_of_joining as Date,
    fromDate
  );

  // get the users approved leave requests within this span
  const usersApprovedLeaveRequests = await client.leaveRequest.findMany({
    where: {
      user_id: user.user.id,
      status: {
        equals: LeaveRequestStatus.APPROVED,
      },
      AND: [
        { from_date: { lte: clConfig.spanEnd } },
        { to_date: { gte: clConfig.spanStart } },
      ],
    },
    select: {
      from_date: true,
      to_date: true,
    },
  });

  // count total leave days within this span
  let totalTakenLeaves = 0;
  for (const leave of usersApprovedLeaveRequests) {
    const start = new Date(
      Math.max(leave.from_date.getTime(), clConfig.spanStart.getTime())
    );
    const end = new Date(
      Math.min(leave.to_date.getTime(), clConfig.spanEnd.getTime())
    );
    const days =
      Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    totalTakenLeaves += days;
  }

  const remainingLeavesInCycle = clConfig.availableLeaves - totalTakenLeaves;

  const totalDaysRequested = getDaysBetween(fromDate, toDate); // inclusive
  const clDaysToApply = Math.min(
    Math.max(remainingLeavesInCycle, 0),
    totalDaysRequested
  );

  // This is how many days are left unpaid
  const unpaidDays = totalDaysRequested - clDaysToApply;

  // Use a Prisma transaction to ensure both requests are created or neither is.
  await client.$transaction(async (prisma) => {
    // --- Create the Casual Leave portion (if any CLs are available) ---
    if (clDaysToApply > 0) {
      // Calculate the end date for the CL portion of the request.
      const clEndDate = new Date(fromDate);
      clEndDate.setDate(clEndDate.getDate() + clDaysToApply - 1);
      clEndDate.setHours(23, 59, 59, 999);
      
      console.log("Creating CL request with dates:");
      console.log("fromDate:", fromDate.toISOString());
      console.log("clEndDate:", clEndDate.toISOString());

      await prisma.leaveRequest.create({
          data: {
              from_date: fromDate,
              to_date: clEndDate,
              user_id: user.user.id,
              reason: `(Part 1/2) CL Portion: ${data.reason}`,
              branch_id: user.user.branchId,
              isEmergency: data.isEmergency,
              status: LeaveRequestStatus.PENDING,
              is_approved: false,
              is_casual_leave: true, // This is the CL request
              current_approver_id: firstApprover,
              half_day: data.is_half_day || false,
              half_time: data.half_time || "",
              approved_by: []
          }
      });
    }

    // --- Create the Unpaid/"Reported" Leave portion ---
    if (unpaidDays > 0) {
      const unpaidStartDate = clDaysToApply > 0
        ? new Date(fromDate.getTime() + (clDaysToApply * 24 * 60 * 60 * 1000))
        : new Date(fromDate);
      unpaidStartDate.setHours(0, 0, 1, 0);

      // A reason prefix helps approvers understand why there are two requests.
      const unpaidReasonPrefix =
        clDaysToApply > 0 ? `(Part 2/2) Reported Leave: ` : "(Reported Leave):";
      
      console.log("Creating Unpaid request with dates:");
      console.log("unpaidStartDate:", unpaidStartDate.toISOString());
      console.log("toDate:", toDate.toISOString());
      
      await prisma.leaveRequest.create({
          data: {
              from_date: unpaidStartDate,
              to_date: toDate, // Ends on the original request's end date
              user_id: user.user.id,
              reason: `${unpaidReasonPrefix}${data.reason}`,
              branch_id: user.user.branchId,
              isEmergency: data.isEmergency,
              status: LeaveRequestStatus.PENDING,
              is_approved: false,
              is_casual_leave: false, // This is the Unpaid/"Reported" request
              current_approver_id: firstApprover,
              half_day: clDaysToApply > 0 ? false : (data.is_half_day || false),
              half_time: clDaysToApply > 0 ? "" : (data.half_time || ""),
              approved_by: []
          }
      });
    }
  });

  console.log("=== SERVER ACTION END ===");
  return {
    success: true,
    message: `Leave request submitted successfully. ${clDaysToApply} Casual Leave day(s) and ${unpaidDays} Unpaid/Reported Leave day(s) requested.`,
  };
};

export const getMyLeaveRequests = async () => {
  const user = await getServerSession(authOptions);
  if (!user) {
    return [];
  }

  const settings = await getPrismaClient(
    user.user.tenantId as tenantId
  ).branchSettings.findUnique({
    where: {
      branch_id: user.user.branchId,
    },
  });

  const dateFromNow = new Date();

  dateFromNow.setDate(
    dateFromNow.getDate() - (settings?.casual_leave_months || 2)
  );

  return getPrismaClient(user.user.tenantId as tenantId).leaveRequest.findMany({
    where: {
      user_id: user.user.id,
      branch_id: user.user.branchId,
      created_at: {
        gte: dateFromNow,
      },
    },
    include: {
      branch: true,
    },
  });
};

export const getMyApprovalQueue = async () => {
  const user = await getServerSession(authOptions);

  if (!user) {
    return [];
  }
  if (user.user.role == UserType.EMPLOYEE) {
    return [];
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  return client.leaveRequest.findMany({
    where: {
      current_approver_id: user.user.id,
      status: LeaveRequestStatus.PENDING,
    },
    include: {
      branch: true,
      user: true,
    },
  });
};

export const ApproveLeaveRequest = async (id: string) => {
  const user = await getServerSession(authOptions);

  if (!user) {
    throw new Error("User Not Authenticated");
  }
  const client = getPrismaClient(user.user.tenantId as tenantId);

  // get the next approver
  const settings = await client.branchSettings.findUnique({
    where: {
      branch_id: user.user.branchId,
    },
  });

  const leaveRequest = await client.leaveRequest.findUnique({
    where: {
      id: id,
    },
  });

  if (leaveRequest?.status != LeaveRequestStatus.PENDING) {
    throw new Error("Leave request is not pending");
  }

  let approversList: string[];
  if (leaveRequest?.isEmergency) {
    approversList = settings?.leave_request_order_emergency as string[];
  } else {
    approversList = settings?.leave_request_order as string[];
  }

  // check the where the approver is
  const approverIndex = approversList.indexOf(user.user.id);
  if (approverIndex == -1) {
    throw new Error("You are not authorized to approve this leave request");
  }

  const newApprovedBy = leaveRequest?.approved_by as string[];
  newApprovedBy?.push(user.user.id);

  // check if he is the last approver
  if (approverIndex == approversList.length - 1) {
    await client.leaveRequest.update({
      where: {
        id: id,
      },
      data: {
        status: LeaveRequestStatus.APPROVED,
        is_approved: true,
        approved_by: newApprovedBy,
      },
    });
  } else {
    await client.leaveRequest.update({
      where: {
        id: id,
      },
      data: {
        current_approver_id: approversList[approverIndex + 1],
        approved_by: newApprovedBy,
      },
    });
  }
};

export const rejectRequest = async (id: string) => {
  const user = await getServerSession(authOptions);

  if (!user) {
    throw new Error("User not authenticated");
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  const leaveRequest = await client.leaveRequest.findUnique({
    where: {
      id: id,
    },
  });

  if (leaveRequest?.current_approver_id != user.user.id) {
    throw new Error("Bad Request");
  }

  // update status
  await client.leaveRequest.update({
    where: {
      id: id,
    },
    data: {
      status: LeaveRequestStatus.REJECTED,
    },
  });
};

export const cancelRequest = async (id: string) => {
  const user = await getServerSession(authOptions);
  if (!user) {
    throw new Error("User not authenticated");
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  const leaveRequest = await client.leaveRequest.findUnique({
    where: {
      id: id,
    },
  });

  if (leaveRequest?.user_id != user.user.id) {
    throw new Error("Bad request");
  }

  await client.leaveRequest.update({
    where: {
      id: id,
    },
    data: {
      status: LeaveRequestStatus.CANCELLED,
    },
  });
};

export const getTotalTakenCls = async () => {
  const user = await getServerSession(authOptions);
  if (!user) {
    return 0;
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  const settings = (await client.branchSettings.findUnique({
    where: {
      branch_id: user.user.branchId,
    },
  })) as BranchSettings;

  const usersDateofJoining = await client.user.findFirst({
    where: {
      id: user.user.id,
    },
    select: {
      date_of_joining: true,
    },
  });

  // Check the CL limit
  const clConfig: availableCls = getAvailableCls(
    settings.casual_leave_months,
    settings.casual_leave_per_unit,
    usersDateofJoining?.date_of_joining as Date
  );

  // Get the user's approved casual leave requests within this span
  const usersApprovedCasualLeaveRequests = await client.leaveRequest.findMany({
    where: {
      user_id: user.user.id,
      status: {
        equals: LeaveRequestStatus.APPROVED,
      },
      is_casual_leave: true, // Only count casual leave requests
      AND: [
        { from_date: { lte: clConfig.spanEnd } },
        { to_date: { gte: clConfig.spanStart } },
      ],
    },
    select: {
      from_date: true,
      to_date: true,
    },
  });

  // Count total casual leave days within this span
  let totalTakenCasualLeaves = 0;
  for (const leave of usersApprovedCasualLeaveRequests) {
    const start = new Date(
      Math.max(leave.from_date.getTime(), clConfig.spanStart.getTime())
    );
    const end = new Date(
      Math.min(leave.to_date.getTime(), clConfig.spanEnd.getTime())
    );
    const days =
      Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    totalTakenCasualLeaves += days;
  }

  return totalTakenCasualLeaves;
};

export const getJoiningDate = async () => {
  const user = await getServerSession(authOptions);
  if (!user) {
    return 0;
  }

  const client = getPrismaClient(user.user.tenantId as tenantId);

  const usersDateofJoining = await client.user.findFirst({
    where: {
      id: user.user.id,
    },
    select: {
      date_of_joining: true,
    },
  });

  return usersDateofJoining?.date_of_joining;
};
