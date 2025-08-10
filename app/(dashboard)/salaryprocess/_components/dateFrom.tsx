"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { dateFormSchema } from "@/schema/dateForm"
import { DatePicker } from "@/components/DatePicker"
import { useMutation } from "@tanstack/react-query"
import { processEmployeeSalary } from "@/actions/salary/process"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

type dateFormValues = z.infer<typeof dateFormSchema>

export function DateForm() {

    const router = useRouter();

    const form = useForm<dateFormValues>({
        resolver: zodResolver(dateFormSchema),
        mode: "onChange",
    })

    const onSubmit = (values: dateFormValues) => {
        toast.loading("Saving...", { id: "dateform" });
        saveMutation.mutate(values)
    }
    const saveMutation = useMutation({
        mutationFn: processEmployeeSalary,
        onSuccess: ({processMonth, year}:dateFormValues) => {
            toast.success("Process Completed", { id: "dateform" })
            router.push(`payroll-history/${processMonth}/${year}`)
        },
        onError: () => {
            toast.success("Something went wrong", { id: "dateform" })
        }
    })
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex flex-row gap-3 mt-5 items-center">
                <FormField
                    control={form.control}
                    name="fromDate"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Date From</FormLabel>
                            <FormControl>
                                <DatePicker placeholder="" field={field} />
                            </FormControl>
                            <FormDescription>
                               This date will also be included
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="toDate"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Date To</FormLabel>
                            <FormControl>
                                <DatePicker field={field} placeholder=""/>
                            </FormControl>
                            <FormDescription>
                               This date will also be included.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                    <FormField
                        control={form.control}
                        name="processMonth"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Salary Month</FormLabel>
                                <Select onValueChange={field.onChange} >
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Salary Month" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {
                                            ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"].map((month) => (
                                                <SelectItem value={month} key={month}>{month}</SelectItem>
                                            ))
                                        }
                                    </SelectContent>
                                </Select>
                                <FormDescription>
                                    you cannot process same month twice for a employee
                            </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Year</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} 
                                onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                            </FormControl>
                            <FormDescription>
                                Enter the Year ex.2025
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                    <Button type="submit"
                    disabled={saveMutation.isPending}
                    >Start Process</Button>
                </div>
            </form>
        </Form>
    )
}