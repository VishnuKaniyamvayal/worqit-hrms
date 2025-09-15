"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"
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
import { AlertDialogCancel } from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTransition } from "react"
import { useRouter } from "next/navigation"

type leaveRequestFormValues = z.infer<typeof leaveRequestSchema>

export function LeaveREquestForm({ setOpen }: { setOpen: (open: boolean) => void }) {
    const [, startTransition] = useTransition();
    const router = useRouter();

    const form = useForm<leaveRequestFormValues>({
        resolver: zodResolver(leaveRequestSchema),
        defaultValues: {
            "half_time": "1"
        },
        mode: "onChange",
    })
    const isOneDayLeave = useWatch({ control: form.control, name: "is_one_day" })
    const isHalfDayLeave = useWatch({ control: form.control, name: "is_half_day" })

    const onSubmit = (values: leaveRequestFormValues) => {
        toast.loading("Creating Request...", { id: "req" });
        console.log("values", values)
        // saveMutation.mutate(values);
    }

    const saveMutation = useMutation({
        mutationFn: createLeaveRequest,
        onSuccess: (req) => {
            if(req?.success){
                toast.success(req.message, { id: "req" })
                setOpen(false);
                startTransition(() => {
                    router.refresh()
                })
            }
            else{
                toast.error(req?.message, { id: "req" })
            }
        },
        onError: () => {
            toast.error("Something Went Wrong", { id: "req" })
        }
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex justify-between">
                    <FormField
                        control={form.control}
                        name="is_one_day"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center gap-2">
                                    <FormLabel>One Day Leave</FormLabel>
                                    <FormControl>
                                        <Switch id="is_one_day"
                                            checked={field.value}
                                            onCheckedChange={(e) => {
                                                field.onChange(e);
                                                if (!e) {
                                                    form.setValue("is_half_day", false);
                                                }
                                            }}
                                        />
                                    </FormControl>
                                </div>
                                <FormDescription>
                                    Check if it is an one day leave
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="is_half_day"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex items-center gap-2">
                                    <FormLabel>Half day Leave</FormLabel>
                                    <FormControl>
                                        <Switch id="is_half_day"
                                            disabled={!isOneDayLeave}
                                            checked={field.value}
                                            onCheckedChange={(e) => {
                                                field.onChange(e);
                                                if (!e) {
                                                    form.setValue("half_time", undefined);
                                                }
                                            }}
                                        />
                                    </FormControl>
                                </div>
                                <FormDescription>
                                    Check if it is an half day leave
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="flex justify-between">
                    <div className="max-w-[200px]">
                        <FormField
                            control={form.control}
                            name="from_date"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>From Date:</FormLabel>
                                    <FormControl>
                                        <DatePicker onChange={(e: Date) => {
                                            console.log("DatePicker onChange - from_date:", e);
                                            field.onChange(e);
                                            if (isOneDayLeave) {
                                                form.setValue("to_date", e)
                                            }
                                        }} field={field} placeholder="Select Date" futureDates={true} />
                                    </FormControl>
                                    <FormDescription>
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="max-w-[200px]">
                        <FormField
                            control={form.control}
                            name="to_date"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>To Date:</FormLabel>
                                    <FormControl>
                                        <DatePicker 
                                            onChange={(e: Date) => {
                                                console.log("DatePicker onChange - to_date:", e);
                                            }}
                                            disabled={isOneDayLeave} 
                                            field={field} 
                                            placeholder="Select Date" 
                                            futureDates={true} 
                                        />
                                    </FormControl>
                                    <FormDescription>
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>
                <div className="flex justify-between">
                    <FormField
                        control={form.control}
                        name="half_time"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Half Day Time</FormLabel>
                                <Select
                                    disabled={!isHalfDayLeave}
                                    onValueChange={(e) => {
                                        field.onChange(e);
                                    }}
                                    defaultValue={field.value}>
                                    <FormControl >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a branch" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value={"1"} >First Half</SelectItem>
                                        <SelectItem value={"2"} >Second Half</SelectItem>
                                    </SelectContent>
                                </Select>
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
                </div>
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
                        Submit
                    </Button>
                </div>
            </form>
        </Form>
    )
}