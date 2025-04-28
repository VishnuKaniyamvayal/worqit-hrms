import { AttendanceStatus } from "@prisma/client";

export function getAttendanceStatusTailwindColor(status: AttendanceStatus): string {
    switch (status) {
        case AttendanceStatus.PRESENT:
            return "bg-green-500 text-black"; // Green
        case AttendanceStatus.ABSENT:
            return "bg-red-500 text-white"; // Red
        case AttendanceStatus.HALF_DAY:
            return "bg-orange-500 text-black"; // Orange
        case AttendanceStatus.WEEK_OFF:
            return "bg-gray-500 text-white"; // Gray
        case AttendanceStatus.CASUAL_LEAVE:
            return "bg-blue-500 text-white"; // Blue
        case AttendanceStatus.CASUAL_LEAVE_HALF:
            return "bg-blue-300 text-black"; // Light Blue
        case AttendanceStatus.OFF_DAY_PRESENT:
            return "bg-green-400 text-black"; // Light Green
        case AttendanceStatus.OFF_DAY_HALF:
            return "bg-lime-500 text-black"; // Lime
        case AttendanceStatus.HOLIDAY_PRESENT:
            return "bg-purple-700 text-white"; // Deep Purple
        case AttendanceStatus.HOLIDAY_HALF:
            return "bg-purple-500 text-white"; // Purple
        case AttendanceStatus.HOLIDAY:
            return "bg-indigo-600 text-white"; // Indigo
        case AttendanceStatus.RESTRICTED_HOLIDAY:
            return "bg-amber-800 text-white"; // Brown (closest)
        case AttendanceStatus.REPORTED_LEAVE:
            return "bg-red-700 text-white"; // red
        case AttendanceStatus.REPORTED_LEAVE_HALF:
            return "bg-red-900 text-white"; // red
        case AttendanceStatus.ON_DUTY:
            return "bg-teal-500 text-black"; // Teal
        case AttendanceStatus.PENDING:
            return "bg-yellow-500 text-black"; // Yellow/Amber
        default:
            return "text-white"; // Default
    }
}