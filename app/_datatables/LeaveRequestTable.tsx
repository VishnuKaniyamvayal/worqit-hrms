import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/utils/dateFormat";
import { getDatesBetween } from "@/utils/getDatesBetween";
import { LeaveRequest, LeaveRequestStatus } from "@prisma/client";
import { ColumnDef } from "@tanstack/react-table";
import { Ban, CircleCheck, LoaderIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { CancelDialog } from "./_components/ApprovalTable/CancelDialog";

export const LeaveRequestTableColumns: ColumnDef<LeaveRequest>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "half_day",
        header: "",
        cell: () => {

        }
    },
    {
        accessorKey: "half_time",
        header: "",
        cell: () => {
        }
    },
    {
        accessorKey: "from_date",
        header: "From Date",
        cell: ({ row }) => {
            console.log("from_date raw", row.getValue("from_date"))
            return (formatDate(new Date(row.getValue("from_date")) ))
        }
    },
    {
        accessorKey: "id",
        header: "",
        cell: () => {
        }
    },
    {
        accessorKey: "to_date",
        header: "To Date",
        cell: ({ row }) => {
            console.log("to_date raw", row.getValue("to_date"))
            return (formatDate(new Date(row.getValue("to_date"))))
        }
    },
    {
        accessorKey: "reason",
        header: "Reason",
    },
    {
        id: "duration",
        header: "Duration",
        cell: ({ row }) => {
            const length = getDatesBetween(row.getValue("from_date"), row.getValue("to_date")).length
            return (
                length == 1 ? length + " day" : length + " days"
            )
        }
    },
    {
        accessorKey: "status",
        header: "Current Status",
        cell: ({ row }) => (
            getBadge(row.getValue("status"))
        )
    },
    {
        accessorKey: "isEmergency",
        header: "Other Statuses",
        cell: ({ row }) => (
            <>


                {/* Half DayStatus */}
                {
                    row.getValue("half_day") ? (
                        // Half day status
                        row.getValue("half_time") == "1" ?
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
        header: "Action",
        cell: ({ row }) => {

            return (
                <CancelDialog id={row.getValue("id")} status={row.original.status} />
            )
        }
    },
]


const getBadge = (status: LeaveRequestStatus) => {
    switch (status) {
        case LeaveRequestStatus.APPROVED:
            return (
                <Badge
                    variant="default"
                    className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit"}
                >
                    <CircleCheck className="w-[5px] h-[5px] text-black" size={16} />

                    <p className="text-black">Approved</p>
                </Badge>
            )
        case LeaveRequestStatus.REJECTED:
            return (
                <Badge
                    variant="default"
                    className={"flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-red-500 hover:bg-red-600"}
                >
                    <LoaderIcon className="w-[5px] h-[5px] text-black" size={16} />

                    <p className="text-black">Rejected</p>
                </Badge>
            )
        case LeaveRequestStatus.PENDING:
            return (
                <Badge
                    variant="default"
                    className={cn("flex gap-2 pr-4 pl-1 text-muted-foreground w-fit bg-yellow-500 hover:bg-yellow-700")}
                >
                    <LoaderIcon className="w-[5px] h-[5px] text-black" />

                    <p className="text-black">Pending</p>
                </Badge>
            )

        case LeaveRequestStatus.CANCELLED:
            return (
                <Badge
                    variant="secondary"
                    className={cn("flex gap-2 pr-4 pl-1 text-muted-foreground w-fit")}
                >
                    <Ban className="w-[5px] h-[5px] text-white" size={16} />
                    <p className="text-white">Cancelled</p>
                </Badge>
            )
    }
}