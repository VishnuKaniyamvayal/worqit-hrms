"use client"

import UserProfileName from "@/app/(dashboard)/employees/_components/employees-table/UserProfileName";
import { Button } from "@/components/ui/button";
import { Employee } from "@/types/employeeTable";
import { ColumnDef } from "@tanstack/react-table";
import { Copy } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export const salaryAssignTable: ColumnDef<Employee>[] = [
    {
        accessorKey: "employee_id",
        header: "Employee Id",
    },
    {
        accessorKey: "employee_name",
        header: () => null,
        cell: () => null,
    },
    {   
        accessorKey: "id",
        header: () => null,
        cell: () => null,
    },
    {
        accessorKey: "profile",
        header: () => (<h5 className="text-center">Employee Name</h5>),
        cell: ({ row }) => {
            return <UserProfileName
                name={row.getValue("employee_name")}
                profile={row.getValue("profile")} />
        }
    },
    {
        accessorKey: "designation.designation",
        header: "Designation",
    },
    {
        accessorKey: "email",
        header: "Email",
        cell: ({ row }) => {
            const handleCopy = (e: React.MouseEvent) => {
                e.stopPropagation();
                navigator.clipboard.writeText(row.getValue("email"))
                toast.success("Copied to clipboard")
            };
            return (
                <div className="flex items-center gap-2">
                    <h5 className="text-sm">
                        {row.getValue("email")}
                    </h5>
                    <Button
                        size="icon"
                        variant="ghost"
                        className="z-50"
                        onClick={handleCopy}
                        type="button"
                    >
                        <Copy size={10} />
                    </Button>
                </div>
            );
        }
    },
    {
        accessorKey: "profile",
        header: () => null,
        cell: () => null,
    },
    {
        accessorKey: "branch.branch_name",
        header: "Branch",
    },
    {
        accessorKey: "date_of_joining",
        header: "Date of joining",
        cell: ({ row }) => {
            const dateOfJoining = row.getValue("date_of_joining") as Date
            const date = new Date(dateOfJoining)
            const day = date.getDate()
            const month = date.toLocaleString("en-US", { month: "short" })
            const year = date.getFullYear()
            return (
                <div>
                    {`${day}/ ${month}/ ${year}`}
                </div>
            )
        }
    },
    {
        accessorKey: "mobile_number",
        header: "Mobile Number",
    },
    {
        id: "Actions",
        header: () => <div>Action</div>,
        cell: ({ row }) => <Link href={`employee/${row.getValue("id")}`}><Button variant={"outline"}>View</Button></Link>,
    },
]

export const employeeTableMobile: ColumnDef<Employee>[] = [
    {
        accessorKey: "employee_id",
        header: "Employee Id",
    },
    {
        accessorKey: "employee_name",
        header: () => null,
        cell: () => null,
    },
    {
        accessorKey: "id",
        header: () => null,
        cell: () => null,
    },
    {
        accessorKey: "email",
        header: () => null,
        cell: () => null,
    },
    {
        accessorKey: "profile",
        header: () => <h5 className="text-center">Employee Name</h5>,
        cell: ({ row }) => {
            return <UserProfileName
                name={row.getValue("employee_name")}
                profile={row.getValue("profile")}
                email={row.getValue("email")}
            />
        }
    },
    {
        accessorKey: "profile",
        header: () => null,
        cell: () => null,
    },
    {
        id: "Actions",
        header: () => <div>Action</div>,
        cell: ({ row }) => <Link href={`employee/${row.getValue("id")}`}><Button variant={"outline"}>View</Button></Link>,
    },
]