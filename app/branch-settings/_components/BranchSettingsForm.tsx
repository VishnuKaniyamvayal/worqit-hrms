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
import { Branch, UserType } from "@prisma/client"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { AddDesignation } from "@/actions/settings/Designations"
import { branchSettingsFormSchema } from "@/schema/BranchSettingsFormSchema"
import LeaveRequestOrder from "./LeaveRequestOrder"

type branchSettingsForm = z.infer<typeof branchSettingsFormSchema>

export function BranchSettingsForm({ userRole, branches, userBranchId, adminUsers }: { userRole: UserType, branches: Branch[], userBranchId: string, adminUsers: any[] }) {

    const defaultValues: Partial<branchSettingsForm> = {
        branch_id: userRole == UserType.MANAGER ? userBranchId : ""
    }

    const form = useForm<branchSettingsForm>({
        resolver: zodResolver(branchSettingsFormSchema),
        defaultValues,
        mode: "onChange",
    })

    const onSubmit = (values: branchSettingsForm) => {
        toast.loading("Saving...", { id: "desig" });
    }

    const saveMutation = useMutation({
        mutationFn: AddDesignation,
        onSuccess: () => {
            toast.success("Progress Saved", { id: "desig" })
        },
        onError: () => {
            toast.success("Something went wrong", { id: "desig" })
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
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                <LeaveRequestOrder adminUsers={adminUsers} />
                <div className="flex justify-end gap-3">
                    <Button type="submit" disabled={saveMutation.isPending}>Submit</Button>
                </div>
            </form>
        </Form>
    )
}