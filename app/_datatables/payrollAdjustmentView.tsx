"use client"
import { GeneratedSalary } from "@/actions/salary/getGenerated";
import { ColumnDef } from "@tanstack/react-table";

export const payrollAdjustmentTable: ColumnDef<GeneratedSalary>[] = [
    {
        id: "S.No",
        header: "S.No",
        cell: ({ row }) => {
            return row.index + 1
        }
    },
    {
        accessorKey: "user.employee_id",
        header: "Employee Id",
    },
    {
        accessorKey: "user.employee_name",
        header: "Employee Name",
    },
    {
        accessorKey: "gross_earnings",
        header: "Gross Earnings",
    },
    {
        accessorKey: "total_deductions",
        header: "Total Deductions",
    },
    {
        accessorKey: "net_pay",
        header: "Net Pay",
    },
    {
        accessorKey: "notes",
        header: "Notes",
    },
]
