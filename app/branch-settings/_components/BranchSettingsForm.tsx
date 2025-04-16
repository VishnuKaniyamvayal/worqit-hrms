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
import { Branch, BranchSettings, UserType } from "@prisma/client"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { branchSettingsFormSchema } from "@/schema/BranchSettingsFormSchema"
import LeaveRequestOrder from "./LeaveRequestOrder"
import { getSettingsByBranchId, updatebranchSettings } from "@/actions/settings/BranchSettings"
import { useEffect, useState } from "react"
import LeaveRequestOrderE from "./LeaveRequestOrderE"

type branchSettingsForm = z.infer<typeof branchSettingsFormSchema>

export function BranchSettingsForm({ userRole, branches, adminUsers, currentSettings, onBranchChange }: { userRole: UserType, branches: Branch[], adminUsers: any[], currentSettings: BranchSettings, onBranchChange?: (branchId: string) => void }) {

    const [currentSettingsDefault, setCurrentSettingsDefault] = useState<BranchSettings>(currentSettings)

    const form = useForm<branchSettingsForm>({
        resolver: zodResolver(branchSettingsFormSchema),
        defaultValues: {
            branch_id: currentSettingsDefault.branch_id,
            casual_leave_months: currentSettingsDefault.casual_leave_months,
            casual_leave_per_unit: currentSettingsDefault.casual_leave_per_unit,
            leave_request_order: currentSettingsDefault.leave_request_order as string[],
            leave_request_order_emergency: currentSettingsDefault.leave_request_order_emergency as string[],
            punch_grace_minutes: currentSettingsDefault.punch_grace_minutes,
            work_hours_per_day: currentSettingsDefault.work_hours_per_day,
        },
    })

    const onSubmit = (values: branchSettingsForm) => {
        toast.loading("Loading...", { id: "desig" });
        saveMutation.mutate(values)
    }

    const whenBranchChange = async (branchId: string) => {
        getMutation.mutate(branchId)
    }

    const saveMutation = useMutation({
        mutationFn: updatebranchSettings,
        onSuccess: () => {
            toast.success("Progress Saved", { id: "desig" })
        },
        onError: () => {
            toast.success("Something went wrong", { id: "desig" })
        }
    })

    const getMutation = useMutation({
        mutationFn: getSettingsByBranchId,
        onSuccess: (data) => {
            let newData = data as BranchSettings
            form.setValue("casual_leave_months", newData.casual_leave_months)
            form.setValue("casual_leave_per_unit", newData.casual_leave_per_unit)
            form.setValue("leave_request_order", newData.leave_request_order as string[])
            form.setValue("leave_request_order_emergency", newData.leave_request_order_emergency as string[])
            form.setValue("punch_grace_minutes", newData.punch_grace_minutes)
            form.setValue("work_hours_per_day", newData.work_hours_per_day)
        },
        onError: () => {
            toast.success("Something went wrong", { id: "getset" })
        }
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {
                    !!(userRole == UserType.ADMIN) && <FormField
                        control={form.control}
                        name="branch_id"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Branch</FormLabel>
                                <Select onValueChange={(e) => {
                                    field.onChange(e);
                                    if (onBranchChange) {
                                        onBranchChange(e);
                                    }
                                    whenBranchChange(e);
                                }
                                }
                                    defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a branch" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {
                                            branches.map((branch, index) => (
                                                <SelectItem value={branch.id} key={index}>{branch.branch_name}</SelectItem>
                                            ))
                                        }
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />}
                <FormField
                    control={form.control}
                    name="casual_leave_months"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Casual Leave Cycle Duration</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Duration (in months) over which the casual leaves are distributed. For example, 2 months = 2 leaves/month if total leave per cycle is 4.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="casual_leave_per_unit"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Total Casual Leave per Cycle</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Total number of casual leaves granted for each cycle (e.g., 4 leaves every 2 months).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="punch_grace_minutes"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Punch Grace Minutes</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Grace Minutes for the daily attendance. (eg: 30: after 30 mints of morning punch the attendance will be marked as half day)
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="work_hours_per_day"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Work Hours Per Day</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Ex: 8.5 = 8 hours and 30 minutes
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="leave_request_order"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Leave request order</FormLabel>
                            <FormControl>
                                <LeaveRequestOrder
                                    key={form.watch("branch_id")}
                                    name={field.name}
                                    control={form.control}
                                    value={field.value}
                                    onChange={field.onChange}
                                    adminUsers={adminUsers}
                                />
                            </FormControl>
                            <FormDescription>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                >
                </FormField>
                <FormField
                    control={form.control}
                    name="leave_request_order_emergency"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Leave request order on Emergency</FormLabel>
                            <FormControl>
                                <LeaveRequestOrderE
                                    key={form.watch("branch_id")}
                                    name={field.name}
                                    control={form.control}
                                    value={field.value}
                                    onChange={field.onChange}
                                    adminUsers={adminUsers} />
                            </FormControl>
                            <FormDescription>
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                >
                </FormField>
                <div className="flex justify-end gap-3">
                    <Button type="submit" disabled={saveMutation.isPending || getMutation.isPending}>Submit</Button>
                </div>
            </form>
        </Form>
    )
}