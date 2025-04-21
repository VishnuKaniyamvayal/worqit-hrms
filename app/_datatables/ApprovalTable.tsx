import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/utils/dateFormat";
import { getDatesBetween } from "@/utils/getDatesBetween";
import { LeaveRequest, User } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import { ApproveDialog } from "./_components/ApprovalTable/ApproveDialog";
import { RejectionDialog } from "./_components/ApprovalTable/RejectionDialog";
import UserProfileName from "../(dashboard)/employees/_components/employees-table/UserProfileName";

export const ApproverTableColumns: ColumnDef<LeaveRequest>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        id: "UserData",
        header: "User",
        cell: ({ row }) => {
            const user = (row.original as LeaveRequest & { user: User }).user
            return <UserProfileName name={user.employee_name || ""} profile={user.profile || ""} email={user.email || ""} />
        }
    },
    {
        accessorKey: "from_date",
        header: "From Date",
        cell: ({ row }) => {
            return (formatDate(row.getValue("from_date")))
        }
    },
    {
        accessorKey: "to_date",
        header: "To Date",
        cell: ({ row }) => {
            return (formatDate(row.getValue("to_date")))
        }
    },
    {
        accessorKey: "reason",
        header: "Reason",
    },
    {
        accessorKey: "duration",
        header: "Duration",
        cell: ({ row }) => {
            const length = getDatesBetween(row.getValue("from_date"), row.getValue("to_date")).length
            return (
                length == 1 ? length + " day" : length + " days"
            )
        }
    },
    {
        accessorKey: "isEmergency",
        header: "Other Statuses",
        cell: ({ row }) => (
            <>


                {/* Half DayStatus */}
                {
                    row.original.half_day ? (
                        // Half day status
                        row.original.half_time == "1" ?
                            <Badge
                                variant="default"
                                className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-primary mb-1"}
                            >
                                <p className="text-black">First Half</p>
                            </Badge>
                            :
                            <Badge
                                variant="default"
                                className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-primary mb-1"}
                            >
                                <p className="text-black">Second Half</p>
                            </Badge>

                    ) : ""
                }

                {/* Emergency Badge */}
                {row.getValue("isEmergency") ? <Badge
                    variant="default"
                    className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-red-500 hover:bg-red-600"}
                >

                    <p className="text-black text-center">Emergency</p>
                </Badge> : <Badge
                    variant="default"
                    className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-gray-500 hover:bg-gray-600"}
                >

                    <p className="text-black ">No Emergency</p>
                </Badge>}
            </>
        )
    },
    {
        id: "action",
        header: "Actions",
        cell: ({ row }) => (
            <div className="flex gap-2">
                <ApproveDialog id={row.original.id} />
                <RejectionDialog id={row.original.id} />
            </div>
        )
    },
]