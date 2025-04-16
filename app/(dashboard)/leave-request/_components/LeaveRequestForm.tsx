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
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { leaveRequestSchema } from "@/schema/LeaveRequestSchema"
import { DatePicker } from "@/components/DatePicker"
import { createLeaveRequest } from "@/actions/attendance/leaveRequest"
import { Switch } from "@/components/ui/switch"
import { AlertDialogAction, AlertDialogCancel } from "@/components/ui/alert-dialog"



type leaveRequestFormValues = z.infer<typeof leaveRequestSchema>

export function LeaveREquestForm() {

    const form = useForm<leaveRequestFormValues>({
        resolver: zodResolver(leaveRequestSchema),
        mode: "onChange",
    })

    const onSubmit = (values: leaveRequestFormValues) => {
        toast.loading("Creating Request...", { id: "req" });
        saveMutation.mutate(values)
    }

    const saveMutation = useMutation({
        mutationFn: createLeaveRequest,
        onSuccess: () => {
            toast.success("Progress Saved", { id: "req" })
        },
        onError: () => {
            toast.success("Something went wrong", { id: "req" })
        }
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="from_date"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>From Date:</FormLabel>
                            <FormControl>
                                <DatePicker field={field} placeholder="Select Date" futureDates={true} />
                            </FormControl>
                            <FormDescription>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="to_date"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>To Date:</FormLabel>
                            <FormControl>
                                <DatePicker field={field} placeholder="Select Date" futureDates={true} />
                            </FormControl>
                            <FormDescription>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="reason"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Reason</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter reason for leave in short
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="isEmergency"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center gap-2">
                                <FormLabel>Emergency </FormLabel>
                                <FormControl>
                                    <Switch id="isEmergency"
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                            </div>
                            <FormDescription>
                                Check if it is an emergency leave
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex justify-end gap-3">
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <Button type="submit" disabled={saveMutation.isPending}>
                        <AlertDialogAction>Submit</AlertDialogAction>
                    </Button>
                </div>
            </form>
        </Form>
    )
}