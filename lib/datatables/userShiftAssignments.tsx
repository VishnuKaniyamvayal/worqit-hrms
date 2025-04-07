"use client"

import { Badge } from "@/components/ui/badge"
import { formatDate } from "@/utils/dateFormat"
import { UserShiftAssignment } from "@prisma/client"
import { ColumnDef } from "@tanstack/react-table"

export const userShiftAssignments: ColumnDef<UserShiftAssignment>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "shift.shift_name",
        header: "Shift"
    },
    {
        accessorKey: "shift.shift_start",
        header: "Start time(24-hr)"
    },
    {
        accessorKey: "shift.shift_end",
        header: "End time(24-hr)"
    },
    {
        accessorKey: "effective_from",
        header: "Effective from",
        cell: ({ row }) => { return (formatDate(row.getValue("effective_from"))) }
    },
    {
        accessorKey: "effective_to",
        header: "Effective to",
        cell: ({ row }) => { return (row.getValue("effective_to") ? formatDate(row.getValue("effective_to")) : <Badge>Current</Badge>) }
    },
]