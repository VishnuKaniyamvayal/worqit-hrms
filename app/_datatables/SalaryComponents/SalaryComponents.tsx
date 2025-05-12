"use client"

import { serializedSalaryComponents } from "@/actions/settings/Salary"
import { Badge } from "@/components/ui/badge"
import { ColumnDef } from "@tanstack/react-table"

export const SalaryComponentsTable: ColumnDef<serializedSalaryComponents>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "name",
        header: "Component Name"
    },
    {
        accessorKey: "short_name",
        header: "Short Name"
    },
    {
        accessorKey: "formula",
        header: "Formula if any"
    },
    {
        accessorKey: "type",
        cell: ({ row }) => {
            return (
                row.original.type ?
                    <Badge variant="default" className="bg-green-500 hover:bg-green-600">Addition</Badge>
                    :
                    <Badge variant="default" className="bg-red-500 hover:bg-red-600">Deduction</Badge>
            )
        }
    },
]