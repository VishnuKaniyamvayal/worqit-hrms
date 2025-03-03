"use client"

import { Designation } from "@prisma/client"
import { ColumnDef } from "@tanstack/react-table"

export const designationTable: ColumnDef<Designation>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "designation",
        header: "Designation"
    },
    {
        accessorKey: "branch.branch_name",
        header: "Branch"
    },
]