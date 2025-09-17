import { tenant } from "@/lib/tenants";
import { getHoursBetweenStrings } from "@/utils/getHoursBetween";
import { Attendance, AttendanceStatus, LeaveRequestStatus, PrismaClient, Shift, Weeks, } from "@prisma/client";
import { toZonedTime , fromZonedTime } from "date-fns-tz"

// TODO: Need to Change as per the branch
const timeZone = "Asia/Kolkata" // or per branch

interface punchSelect {
    id: string
    user_id: string,
    punch_time: Date,
}

const WeekNumMap: { [key: number]: Weeks } = {
    0: Weeks.SUNDAY,
    1: Weeks.MONDAY,
    2: Weeks.TUESDAY,
    3: Weeks.WEDNESDAY,
    4: Weeks.THURSDAY,
    5: Weeks.FRIDAY,
    6: Weeks.SATURDAY
}

interface firstAndLastPunch {
    firstPunch: punchSelect,
    lastPunch?: punchSelect,
    attendanceStatus?: AttendanceStatus
}
export async function processAttendanceFromPunches(tenant: tenant, shiftId: string, processingDate: Date, graceHours: number = 4) {

    console.log("PROCESS STARTED")

    const prismaClient = new PrismaClient({
        datasources: {
            db: {
                url: tenant.dbUrl
            }
        }
    })

    console.log("PRISMA CLIENT INITIALIZED")

    // get the shift details
    const shift: Shift | null = await prismaClient.shift.findUnique({
        where: {
            id: shiftId
        }
    })
    if (!shift) {
        throw new Error("No shift data found")
    }

    // get all the users who come under the shift
    const usersUnderShift = await prismaClient.userShiftAssignment.findMany({
        where: {
            shift_id: shiftId,
            effective_to: null
        }
    })

    // get approved leave dates from the workCalendar
    const WorkLeaves = new Set<string>()

    const LeaveCalendar = await prismaClient.workCalendar.findMany({
        where: {
            is_working_day: false,
            // date: getUTCTime(processingDate)
            date: processingDate
        }
    })

    for (const leave of LeaveCalendar) {
        WorkLeaves.add(leave.date.toDateString())
    }

    // get approved leaves for the date
    const leaveApprovedUsers = new Set<string>()
    const halfLeaveApprovedUsers = new Set<string>()
    const leaveWithoutCl = new Set<string>()
    const halfLeaveWithoutCl = new Set<string>()
    const startLocal = new Date(processingDate); startLocal.setHours(0,0,0,0);
    const startOfDay = fromZonedTime(startLocal, timeZone);
    
    const endLocal = new Date(processingDate); endLocal.setHours(23,59,59,0);
    const endOfDay = fromZonedTime(endLocal, timeZone);

    console.log("================================");
    console.log("START OF DAY", startOfDay);
    console.log("END OF DAY", endOfDay);
    console.log("================================");

    const allApprovedLeaves = await prismaClient.leaveRequest.findMany({
        where: {
            status: LeaveRequestStatus.APPROVED,
            from_date: {
                // lte: getUTCTime(processingDate),
                lte: endOfDay,
            },
            to_date: {
                // gte: getUTCTime(processingDate)
                gte: startOfDay
            }
        }
    })

    console.log("================================");
    console.log("ALL APPROVED LEAVES", allApprovedLeaves);
    console.log("================================");

    for (const leave of allApprovedLeaves) {
        if (leave.is_casual_leave) {
            if (leave.half_day) {
                halfLeaveApprovedUsers.add(leave.user_id)
            }
            else {
                leaveApprovedUsers.add(leave.user_id)
            }
        }
        else {
            if (leave.half_day) {
                halfLeaveWithoutCl.add(leave.user_id)
            }
            else {
                leaveWithoutCl.add(leave.user_id)
            }
        }
    }
    // user details map
    const userDetailsMap = new Map<string, Weeks>()
    const allUsers = await prismaClient.user.findMany({
        where: {
            branch_id: shift.branch_id
        }
    })
    for (const user of allUsers) {
        userDetailsMap.set(user.id, user.week_off)
    }
    console.log("DATA LOADED TO MEMORY")

    // calculate the shift start and end time
    const shiftStartTimeLocal = new Date(processingDate)
    const shiftEndTimeLocal = new Date(processingDate)

    // if the shift span across one day
    if (isOvernightShift(shift.shift_start, shift.shift_end)) {
        shiftStartTimeLocal.setDate(shiftStartTimeLocal.getDate() - 1)
    }

    const [startHours, startMinutes] = shift.shift_start.split(':').map(Number);
    const [endHours, endMinutes] = shift.shift_end.split(':').map(Number);

    shiftStartTimeLocal.setHours(startHours, startMinutes, 0, 0);

    shiftEndTimeLocal.setHours(endHours, endMinutes, 0, 0);

    const shiftStartTime = fromZonedTime(shiftStartTimeLocal, timeZone);
    const shiftEndTime = fromZonedTime(shiftEndTimeLocal, timeZone);

    const startTime = new Date(shiftStartTime.getTime() - graceHours * 60 * 60 * 1000)
    const endTime = new Date(shiftEndTime.getTime() + graceHours * 60 * 60 * 1000)

    const allPunches = await prismaClient.punch.findMany({
        where: {
            branch_id: shift.branch_id as string,
            punch_time: {
                gte: startTime,
                lte: endTime
            }
        },
        select: {
            id: true,
            user_id: true,
            punch_time: true,
        },
        orderBy: {
            punch_time: 'asc'
        },
    })
    // create a hashmap to map userid => punchDetails
    const userPunchMap = new Map<string, firstAndLastPunch>()
    for (const punch of allPunches) {
        if (!userPunchMap.has(punch.user_id)) {
            userPunchMap.set(punch.user_id, { firstPunch: punch })
        }
        else {
            userPunchMap.set(punch.user_id, { ...userPunchMap.get(punch.user_id) as firstAndLastPunch, lastPunch: punch })
        }
    }

    console.log("================================");
    console.log("USER PUNCH MAP", userPunchMap);
    console.log("================================");

    const attendanceData: Attendance[] = []
    console.log("PUNCH ANALYZED")
    console.log("CREATING ATTENDANCE RECORD")

    for (const user of usersUnderShift) {
        const currentAttendanceStatus = getAttendanceStatus(shift, userPunchMap.get(user.user_id)?.firstPunch.punch_time || null,
            userPunchMap.get(user.user_id)?.lastPunch?.punch_time || null,
            userDetailsMap.get(user.user_id) as Weeks,
            processingDate,
            WorkLeaves,
            [leaveApprovedUsers.has(user.user_id), halfLeaveApprovedUsers.has(user.user_id)], // [true,true] => [0] casual_leave, [1] casual_leave_half_day 
            [leaveWithoutCl.has(user.user_id), halfLeaveWithoutCl.has(user.user_id)], // [true,true] => [0] reported_Leave, [1] reported_leave_half 
        )
        const attendanceDate = new Date(processingDate)
        attendanceDate.setHours(0, 0, 0, 0)
        attendanceData.push({
            user_id: user.user_id,
            branch_id: String(shift.branch_id),
            shift_id: String(shift.id),
            date: attendanceDate,
            // date: getUTCTime(attendanceDate),
            status: currentAttendanceStatus,
            first_punch_in: userPunchMap.get(user.user_id)?.firstPunch.punch_time || null,
            last_punch_out: userPunchMap.get(user.user_id)?.lastPunch?.punch_time || null,
            approved_at: null,
            approved_by: null,
            comments: null,
            is_approved: true,
            overtime_hours: getOvertimeHours(shift, userPunchMap.get(user.user_id)?.firstPunch?.punch_time || null, userPunchMap.get(user.user_id)?.lastPunch?.punch_time || null),
            work_hours: calculateWorkHours(userPunchMap.get(user.user_id)?.firstPunch?.punch_time || null, userPunchMap.get(user.user_id)?.lastPunch?.punch_time || null)
        } as Attendance);
    }
    console.log("================================");
    console.log("ATTENDANCE DATA", attendanceData);
    console.log("================================");
    // await prismaClient.attendance.createMany({
    //     data: attendanceData,
    //     skipDuplicates: true
    // })

    console.log("DISCONNECTING PRISMA CLIENT")
    prismaClient.$disconnect()
    console.log("PROCESS COMPLETED")
}

function isOvernightShift(start: string, end: string) {
    const baseDate = new Date(new Date().toISOString()); // forces UTC

    const startTimeLocal = new Date(baseDate)
    const [startHours, startMinutes, startSeconds] = start.split(":").map(Number)
    startTimeLocal.setUTCHours(startHours, startMinutes, startSeconds, 0);

    const endTimeLocal = new Date(baseDate)
    const [endHours, endMinutes, endSeconds] = end.split(":").map(Number)
    endTimeLocal.setUTCHours(endHours, endMinutes, endSeconds, 0);

    const startTime = fromZonedTime(startTimeLocal, timeZone);
    const endTime = fromZonedTime(endTimeLocal, timeZone);

    return startTime > endTime
}

function getOvertimeHours(shift: Shift, punchIn: Date | null, punchOut: Date | null) {
    if (!punchIn || !punchOut){
        return 0;
    }

    const workHours = calculateWorkHours(punchIn, punchOut);
    const shiftHours = getHoursBetweenStrings(shift.shift_start, shift.shift_end);

    return (workHours - shiftHours) > 0
        ? Math.round((workHours - shiftHours) * 100) / 100
        : 0;
}

function calculateWorkHours(punchIn: Date | null, punchOut: Date | null) {
    if (!punchIn || !punchOut) {
        return 0;
    }

    let diffMs = punchOut.getTime() - punchIn.getTime();
    if (diffMs < 0) {
        diffMs = 0;
    }
    const diffHours = diffMs / (1000 * 60 * 60);
    return Math.round(diffHours * 100) / 100;
}

function getAttendanceStatus(shift: Shift, punchIn: Date | null,
    punchOut: Date | null, weekOff: Weeks, processingDate: Date, WorkLeaves: Set<string>,
    hasApprovedLeave: [boolean, boolean] = [false, false],
    hasReportedLeave: [boolean, boolean] = [false, false]
) {
    const localDate = toZonedTime(processingDate, timeZone)
    const WORK_HOUR_GRACE = 1
    const WorkHours = calculateWorkHours(punchIn, punchOut)
    const shiftHours = getHoursBetweenStrings(shift.shift_start, shift.shift_end)
    // if there is no punch
    if (!punchIn && !punchOut) {
        // check if it is weekoff
        if (weekOff == WeekNumMap[localDate.getDay()]) {
            return AttendanceStatus.WEEK_OFF
        }
        // check if it is holiday
        if (WorkLeaves.has(processingDate.toDateString())) {
            return AttendanceStatus.HOLIDAY
        }
        if (hasApprovedLeave[0]) // casual leave 
        {
            return AttendanceStatus.CASUAL_LEAVE
        }
        if (hasApprovedLeave[1]) // casual leave half 
        {
            return AttendanceStatus.CASUAL_LEAVE_HALF
        }
        if (hasReportedLeave[0]) // reported leave 
        {
            return AttendanceStatus.REPORTED_LEAVE
        }
        if (hasReportedLeave[1]) // reported leave half 
        {
            return AttendanceStatus.REPORTED_LEAVE_HALF
        }
    }

    if (!!punchIn  && !punchOut) {
        return AttendanceStatus.PENDING
    }

    // Full day present
    if (WorkHours >= shiftHours - WORK_HOUR_GRACE) {
        if (weekOff == WeekNumMap[localDate.getDay()]) {
            return AttendanceStatus.OFF_DAY_PRESENT
        }
        if (WorkLeaves.has(processingDate.toDateString())) {
            return AttendanceStatus.HOLIDAY_PRESENT
        }
        return AttendanceStatus.PRESENT
    }

    // Half Day present
    if (WorkHours >= (shiftHours / 2) - WORK_HOUR_GRACE) {
        if (weekOff == WeekNumMap[processingDate.getDay()]) {
            return AttendanceStatus.OFF_DAY_HALF
        }
        if (WorkLeaves.has(processingDate.toDateString())) {
            return AttendanceStatus.HOLIDAY_HALF
        }
        return AttendanceStatus.HALF_DAY
    }

    return AttendanceStatus.ABSENT
}

// function getUTCTime(localDate: Date): Date {
//     return new Date(localDate.getTime() + localDate.getTimezoneOffset() * 60000);
// }

