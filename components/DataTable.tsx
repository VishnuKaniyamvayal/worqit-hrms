"use client"

import {
    ColumnDef,
    ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Input } from "./ui/input"
import { useState } from "react"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { CircleXIcon } from "lucide-react"
interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    searchableFields?: { key: string, name: string, options?: any[] }[]
    className?: string
}

export default function DataTable<TData, TValue>({ columns, data, searchableFields = [], className = "" }: DataTableProps<TData, TValue>) {
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(
        []
    )

    const [currentFilters, setCurrentFilters] = useState<{ id: string, value: string }[]>([])
    const [selectedSearchableField, setSelectedSearchableField] = useState<{ key: string, name: string, options?: any[] }>(searchableFields.length > 0 ? searchableFields[0] : { key: "", name: "" })

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        onColumnFiltersChange: setColumnFilters,
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        state: {
            columnFilters,
        },
        initialState: {
            pagination: {
                pageSize: 7
            }
        }
    })

    const handleSearch = (value: string) => {
        table.getColumn(selectedSearchableField.key)?.setFilterValue(value);
        setTimeout(() => {
            const filters = table.getState().columnFilters
            setCurrentFilters(filters as { id: string, value: string }[])
        }, 0)
    }

    const handleValueChange = (key: string) => {
        const selectedField = searchableFields.find((field) => field.key === key);
        if (selectedField) {
            setSelectedSearchableField(selectedField);
        }
    }

    const handleClearFilter = (id: string) => {
        table.getColumn(id)?.setFilterValue(undefined)
        setTimeout(() => {
            const filters = table.getState().columnFilters
            setCurrentFilters(filters as { id: string, value: string }[])
        }, 0)
    }

    return (
        <div className={`flex flex-col flex-1 gap-5 ${className}`}>
            {/* search */}
            {
                (searchableFields!.length > 0) && (
                    <div className="flex justify-start gap-2 flex-col">
                        <div className="flex gap-2 justify-start">
                            {
                                selectedSearchableField.options ?
                                    <Select
                                        value={(table.getColumn(selectedSearchableField.key)?.getFilterValue() as string) ?? ""}
                                        onValueChange={(value) => handleSearch(value)}
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder={`Select ${selectedSearchableField.name}`} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {selectedSearchableField.options.map((option) => (
                                                <SelectItem key={option} value={option}>
                                                    {option}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    : <Input
                                        placeholder="Search"
                                        value={(table.getColumn(selectedSearchableField.key)?.getFilterValue() as string) ?? ""}
                                        onChange={(event) => handleSearch(event.target.value)}
                                        className="max-w-xs"
                                    />
                            }

                            {/* search box */}
                            <div className="flex">
                                <Select value={selectedSearchableField.key} onValueChange={handleValueChange}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Column" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {
                                            searchableFields.map((field, index) => (
                                                <SelectItem key={index} value={field.key}>{field.name}</SelectItem>
                                            ))
                                        }
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        {/* applied filters */}
                        <div className="flex flex-wrap gap-1">
                            {
                                currentFilters.length > 0 && <p className="text-xs text-muted-foreground p-1">Applied Filters :</p>
                            }
                            {
                                currentFilters.map((filter, index) => {
                                    const keyField = searchableFields.find((field) => field.key == filter.id)
                                    return (
                                        <Badge onClick={() => { handleClearFilter(filter.id) }} key={index} variant="secondary" className="!pl-2 !py-1">{`${keyField?.name} : ${filter.value}`}<CircleXIcon size={13} className="ml-1 text-red-900 cursor-pointer" /></Badge>
                                    )
                                })
                            }
                        </div>
                    </div>)
            }

            <div className="rounded-md border w-full">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id} className="">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* pagination */}
            <div className="flex items-center justify-end space-x-2 py-4">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    Previous
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    Next
                </Button>
            </div>
        </div>
    )
}