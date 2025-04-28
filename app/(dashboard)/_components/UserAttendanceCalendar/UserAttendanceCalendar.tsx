import { AttendanceStatus } from "@prisma/client"
import UserCalendar from "./UserCalendar"
import { cn } from "@/lib/utils"
import { getAttendanceByUserId } from "@/actions/attendance/getAttendance"

interface Props {
    userId: string
}
const UserAttendanceCalendar = async ({ userId }: Props) => {

    const legend: { status: AttendanceStatus, color: string }[] = []

    for (const status in AttendanceStatus) {
        legend.push({
            status: status as AttendanceStatus,
            color: getAttendanceStatusTailwindColor(status as AttendanceStatus)
        })
    }
    const attendanceData = await getAttendanceByUserId(userId, new Date().getMonth() + 1, new Date().getFullYear())
    const events = attendanceData.map((data) => {
        data.date.setHours(4, 0, 0, 0)
        return ({
            id: data.id,
            start: data.date,
            end: data.date,
            title: "1",
            status: data.status
        })
    })
    return (
        <div>
            {/* CALENDAR */}
            <UserCalendar initialEvents={events} />
            {/* legend */}
            <div className="flex flex-wrap gap-2 my-2 justify-center">
                {
                    legend.map(({ status, color }) => (
                        <div key={status} className="flex gap-1 items-center">
                            <div className={cn("h-5 w-5 rounded", color)}>
                                x
                            </div>
                            <p className="text-[10px]">{status}</p>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

function getAttendanceStatusTailwindColor(status: AttendanceStatus): string {
    switch (status) {
        case AttendanceStatus.PRESENT:
            return "bg-green-500 text-green-500 "; // Green
        case AttendanceStatus.ABSENT:
            return "bg-red-500 text-red-500 "; // Red
        case AttendanceStatus.HALF_DAY:
            return "bg-orange-500 text-orange-500 "; // Orange
        case AttendanceStatus.WEEK_OFF:
            return "bg-gray-500 text-gray-500 "; // Gray
        case AttendanceStatus.CASUAL_LEAVE:
            return "bg-blue-500 text-blue-500 "; // Blue
        case AttendanceStatus.CASUAL_LEAVE_HALF:
            return "bg-blue-300 text-blue-300"; // Light Blue
        case AttendanceStatus.OFF_DAY_PRESENT:
            return "bg-emerald-300 text-emerald-300"; // Light Green
        case AttendanceStatus.OFF_DAY_HALF:
            return "bg-lime-500 text-lime-500 "; // Lime
        case AttendanceStatus.HOLIDAY_PRESENT:
            return "bg-purple-700 text-purple-700"; // Deep Purple
        case AttendanceStatus.HOLIDAY_HALF:
            return "bg-purple-500 text-purple-500 "; // Purple
        case AttendanceStatus.HOLIDAY:
            return "bg-indigo-600 text-indigo-600"; // Indigo
        case AttendanceStatus.RESTRICTED_HOLIDAY:
            return "bg-amber-800 text-amber-800"; // Brown (closest)
        case AttendanceStatus.ON_DUTY:
            return "bg-teal-500 text-teal-500 "; // Teal
        case AttendanceStatus.REPORTED_LEAVE_HALF:
            return "bg-red-900 text-red-900 "; // Red
        case AttendanceStatus.REPORTED_LEAVE:
            return "bg-red-700 text-red-700 "; // Red
        case AttendanceStatus.PENDING:
            return "bg-yellow-500 text-yellow-500 "; // Yellow/Amber
        default:
            return "text-white"; // Default
    }
}

export default UserAttendanceCalendar