import { tenants } from "@/lib/tenants";
import { processAttendanceFromPunches } from "./attendanceProcess";

try {
    processAttendanceFromPunches(tenants.sntech, "1", new Date("2025-04-10"), 3);
} catch (error) {
    console.log(error)
}