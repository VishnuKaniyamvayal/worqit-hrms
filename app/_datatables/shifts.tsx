"use client"

import { getHoursBetween } from "@/utils/getHoursBetween"
import { Shift } from "@prisma/client"
import { ColumnDef } from "@tanstack/react-table"

export const shiftTable: ColumnDef<Shift>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "shift_name",
        header: "Shift"
    },
    {
        accessorKey: "shift_start",
        header: "Start time(24-hr)"
    },
    {
        accessorKey: "shift_end",
        header: "End time(24-hr)"
    },
    {
        id: "shift_time",
        header: "Shift Time",
        cell: ({ row }) => { return (getHoursBetween(row.getValue("shift_start"), row.getValue("shift_end"))) }
    },
    {
        accessorKey: "branch.branch_name",
        header: "Branch"
    },
]