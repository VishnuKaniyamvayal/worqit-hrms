"use client"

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
        accessorKey: "branch.branch_name",
        header: "Branch"
    },
]