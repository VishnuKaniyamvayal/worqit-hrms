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
  const user = await getServerSession(authOptions);

  if (!user) {
    return { success: false, message: "User not authenticated" };
  }

  const { success, data } = leaveRequestSchema.safeParse(form);

  if (!success) {
    return { success: false, message: "Invalid Data" };
  }

  if (data.from_date > data.to_date) {
    return {
      success: false,
      message: "From date cannot be greater than to date",
    };
  }
  console.log(data);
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

  data.from_date = new Date(data.from_date.toISOString().split("T")[0]);
  data.to_date = new Date(data.to_date.toISOString().split("T")[0]);


  let firstApprover: string;
  if (data.isEmergency) {
    firstApprover = settings?.leave_request_order_emergency[0] as string;
  } else {
    firstApprover = settings?.leave_request_order[0] as string;
  }

  if (
    data.is_one_day &&
    data.from_date.toISOString().split("T")[0] !== data.to_date.toISOString().split("T")[0]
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
        lte: data.to_date,
      },
      to_date: {
        gte: data.from_date,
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
    data.from_date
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
  // const currentMonthStart = new Date(data.from_date.getFullYear(), data.from_date.getMonth(), 1);
  // const currentMonthEnd = new Date(data.from_date.getFullYear(), data.from_date.getMonth() + 1, 0);

  // let leavesTakenThisMonth = 0;
  // for (const leave of usersApprovedLeaveRequests) {
  //     const start = new Date(Math.max(leave.from_date.getTime(), currentMonthStart.getTime()));
  //     const end = new Date(Math.min(leave.to_date.getTime(), currentMonthEnd.getTime()));
  //     const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  //     leavesTakenThisMonth += days;
  // }
  const remainingLeavesInCycle = clConfig.availableLeaves - totalTakenLeaves;

  const totalDaysRequested = getDaysBetween(data.from_date, data.to_date); // inclusive
  const clDaysToApply = Math.min(
    Math.max(remainingLeavesInCycle, 0),
    totalDaysRequested
  );

// This is how many days are left unpaid
const unpaidDays = totalDaysRequested - clDaysToApply;

  // Now CL end date:
  const clEndDate = new Date(data.from_date);
  clEndDate.setDate(clEndDate.getDate() + clDaysToApply - 1);
  // Use a Prisma transaction to ensure both requests are created or neither is.
  await client.$transaction(async (prisma) => {
    // --- Create the Casual Leave portion (if any CLs are available) ---
    if (clDaysToApply > 0) {
      // Calculate the end date for the CL portion of the request.
      const clEndDate = new Date(data.from_date);
      clEndDate.setDate(clEndDate.getDate() + clDaysToApply - 1);
      console.log("CL");
      console.log(data.from_date.toLocaleString());
      console.log(clEndDate.toLocaleString());
      console.log(data.from_date);
      console.log(clEndDate);
      console.log(data.from_date.getDate());
      console.log(clEndDate.getDate());
      await prisma.leaveRequest.create({
          data: {
              from_date: data.from_date,
              to_date: clEndDate,
              user_id: user.user.id,
              reason: `(Part 1/2) CL Portion: ${data.reason}`,
              branch_id: user.user.branchId,
              isEmergency: data.isEmergency,
              status: LeaveRequestStatus.PENDING,
              is_approved: false,
              is_casual_leave: true, // This is the CL request
              current_approver_id: firstApprover,
              half_day: false, // A split request cannot be a half day
              half_time: "",
              approved_by: []
          }
      });
    }

    // --- Create the Unpaid/"Reported" Leave portion ---
    // Calculate the start date for the unpaid leave portion.
    // It starts the day after the CL portion ends, or on the original
    // start date if no CLs were available.
    // return [clReq, unpaidReq];
    if (unpaidDays > 0) {
      const unpaidStartDate =
        clDaysToApply > 0
          ? new Date(
              new Date(data.from_date).setDate(
                data.from_date.getDate() + clDaysToApply
              )
            )
          : new Date(data.from_date);

      // A reason prefix helps approvers understand why there are two requests.
      const unpaidReasonPrefix =
        clDaysToApply > 0 ? `(Part 2/2) Reported Leave: ` : "(Reported Leave):";
      console.log("UL");
      console.log(unpaidStartDate.toLocaleString());
      console.log(data.to_date.toLocaleString());
      console.log("UL");
      console.log(unpaidStartDate);
      console.log(data.to_date);
      console.log(unpaidStartDate.getDate());
      console.log(data.to_date.getDate());
    await prisma.leaveRequest.create({
          data: {
              from_date: unpaidStartDate,
              to_date: data.to_date, // Ends on the original request's end date
              user_id: user.user.id,
              reason: `${unpaidReasonPrefix}${data.reason}`,
              branch_id: user.user.branchId,
              isEmergency: data.isEmergency,
              status: LeaveRequestStatus.PENDING,
              is_approved: false,
              is_casual_leave: false, // This is the Unpaid/"Reported" request
              current_approver_id: firstApprover,
              half_day: false, // A split request cannot be a half day
              half_time: "",
              approved_by: []
          }
      });
    }
  });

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
