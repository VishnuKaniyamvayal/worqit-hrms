import { tenant } from "@/lib/tenants";
import { Attendance, AttendanceStatus, PrismaClient, Punch, Shift } from "@prisma/client";

interface punchType {
    firstPunch: { user_id: string, created_at: Date }
    lastPunch?: { user_id: string, created_at: Date }
}

const createAttendanceFromPunches = async (tenant: tenant, date: Date = new Date(), mode: "AFTER_START" | "AFTER_END", shiftId: string | null = '') => {
    const attendance: Attendance[] = [];
    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: tenant.dbUrl
            }
        }
    })
    let shifts = []
    // get all the shifts for the tenant
    if (shiftId) {
        shifts = await prisma.shift.findMany({
            where: {
                id: shiftId
            }
        })
    } else {
        shifts = await prisma.shift.findMany()
    }

    const ShiftUserMap = new Map<Shift, string[]>()

    for (const shift of shifts) {
        const userIds = await prisma.userShiftAssignment.findMany({
            where: {
                shift_id: shift.id,
                effective_from: {
                    gte: date,
                },
                OR: [
                    {
                        effective_to: {
                            lte: date,
                        }
                    },
                    {
                        effective_to: null
                    }
                ]
            },
            select: {
                user_id: true
            }
        })

        ShiftUserMap.set(shift, [...userIds.map((user) => user.user_id)])
    }
    const punchesForToday: Map<string, punchType> = await getPunches(new Date(), false, prisma)
    const punchesIncludingNextDay: Map<string, punchType> = await getPunches(new Date(), true, prisma)

    for (const shift of shifts) {
        // if the function running for after start then mark as present for the users in the shift
        if (mode == "AFTER_START") {
            for (const userId in ShiftUserMap.get(shift) as string[]) {
                if (punchesForToday.has(userId)) {
                    const userPunches = punchesForToday.get(userId) as punchType;
                    const firstPunchIn: Date | null = userPunches.firstPunch?.created_at || null;
                    const lastPunchOut: Date | null = userPunches.lastPunch?.created_at || null;
                    attendance.push({
                        user_id: userId,
                        branch_id: String(shift.branch_id),
                        shift_id: String(shift.id),
                        date: date,
                        status: AttendanceStatus.PRESENT,
                        first_punch_in: firstPunchIn,
                        last_punch_out: lastPunchOut,
                        approved_at: null,
                        approved_by: null,
                        comments: null,
                        is_approved: true,
                        overtime_hours: null,
                        work_hours: null
                    } as Attendance);
                }
                else {
                    attendance.push({
                        user_id: userId,
                        branch_id: String(shift.branch_id),
                        shift_id: String(shift.id),
                        date: date,
                        status: AttendanceStatus.ABSENT,
                        first_punch_in: null,
                        last_punch_out: null,
                        approved_at: null,
                        approved_by: null,
                        comments: null,
                        is_approved: true,
                        overtime_hours: null,
                        work_hours: null
                    } as Attendance);
                }
            }
        }
        else if (mode == "AFTER_END") {

        }
    }
}
const getPunches = async (date: Date, includeNextDay = false, prisma: PrismaClient) => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    let endOfDay
    endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    if (includeNextDay == true) {
        endOfDay.setDate(endOfDay.getDate() + 1)
    }

    // get all the punches for the date
    const punches = await prisma.punch.findMany({
        where: {
            created_at: {
                gte: startOfDay,
                lte: endOfDay
            }
        },
        select: {
            user_id: true,
            created_at: true,
        },
        orderBy: {
            created_at: 'asc'
        },
    })


    const firstAndLastPunches = new Map<string, punchType>()

    for (const punch of punches) {
        if (!firstAndLastPunches.has(punch.user_id)) {
            firstAndLastPunches.set(punch.user_id, { firstPunch: { user_id: punch.user_id, created_at: punch.created_at } })
        }
        else {
            const firstandLastPunchPrev = firstAndLastPunches.get(punch.user_id) as punchType
            firstAndLastPunches.set(punch.user_id, { firstPunch: firstandLastPunchPrev?.firstPunch, lastPunch: punch })
        }
    }
    return firstAndLastPunches
}