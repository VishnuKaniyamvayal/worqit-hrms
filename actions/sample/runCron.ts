"use server"

import { tenants } from "@/lib/tenants";
import { processAttendanceFromPunches } from "@/scripts/cron/attendanceProcess";

export async function runCron(shiftId: string, date: Date, grace: number) {
    return await processAttendanceFromPunches(tenants.sntech, shiftId, date, grace);
}