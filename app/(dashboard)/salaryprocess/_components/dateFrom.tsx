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
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Session } from "next-auth"
import { Branch, UserType } from "@prisma/client"
import { AlertDialogCancel } from "@/components/ui/alert-dialog"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { AlertDialogAction } from "@radix-ui/react-alert-dialog"
import { shiftFromSchema } from "@/schema/ShiftFromSchema"
import { TimePickerWrapper } from "@/components/wrappers/TimePickerWrapper"
import { AddShifts } from "@/actions/settings/Shifts"
import { dateFormSchema } from "@/schema/dateForm"
import { DatePicker } from "@/components/DatePicker"

type dateFormValues = z.infer<typeof dateFormSchema>

export function DateForm() {

    const form = useForm<dateFormValues>({
        resolver: zodResolver(shiftFromSchema),
        mode: "onChange",
    })

    const onSubmit = (values: dateFormValues) => {
        toast.loading("Saving...", { id: "desig" });
        // saveMutation.mutate(values)
    }

    // TODO: backend needed to be written
    // const saveMutation = useMutation({
    //     mutationFn: ,
    //     onSuccess: () => {
    //         toast.success("Progress Saved", { id: "desig" })
    //     },
    //     onError: () => {
    //         toast.success("Something went wrong", { id: "desig" })
    //     }
    // })
    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                                <DatePicker field={field} placeholder="" />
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
                                <FormLabel>Branch</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a branch" />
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
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                <div className="flex justify-end gap-3">
                    {/* <AlertDialogCancel>Cancel</AlertDialogCancel> */}
                    {/* <Button type="submit" disabled={saveMutation.isPending}><AlertDialogAction>Create</AlertDialogAction></Button> */}
                </div>
            </form>
        </Form>
    )
}