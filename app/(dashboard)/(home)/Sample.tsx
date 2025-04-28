"use client"
import { createPunch } from '@/actions/attendance/punch'
import { runCron } from '@/actions/sample/runCron'
import { DatePicker } from '@/components/DatePicker'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TimePickerWrapper } from '@/components/wrappers/TimePickerWrapper'
import { Employee } from '@/types/employeeTable'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { Input } from "@/components/ui/input"
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

export const designationFormSchema = z.object({
    user_d: z.string(),
    punch_time: z.date(),
    punch_time_string: z.string(),
})

export const runCronSchema = z.object({
    shiftId: z.string(),
    date: z.date(),
    grace: z.coerce.number(),
})

type ProfileFormValues = z.infer<typeof designationFormSchema>
// eslint-disable-next-line
const Sample = ({ users, shifts }: { users: Employee[], shifts: any[] }) => {

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(designationFormSchema),
        mode: "onChange",
    })
    const form2 = useForm<z.infer<typeof runCronSchema>>({
        resolver: zodResolver(runCronSchema),
        mode: "onChange",
    })

    const onSubmit = (values: ProfileFormValues) => {
        toast.loading("Saving...", { id: "desig" });
        saveMutation.mutate(values)
    }

    const onSubmit2 = (values: z.infer<typeof runCronSchema>) => {
        toast.loading("Saving...", { id: "desig2" });
        saveMutation2.mutate(values)
    }

    const saveMutation = useMutation({
        mutationFn: (data: ProfileFormValues) => {
            return createPunch(data.user_d, data.punch_time, data.punch_time_string);
        },

        onSuccess: () => {
            toast.success("Punch Created", { id: "desig" })
        },
        onError: () => {
            toast.success("Something went wrong", { id: "desig" })
        }
    })

    const saveMutation2 = useMutation({
        mutationFn: (data: z.infer<typeof runCronSchema>) => {
            return runCron(data.shiftId, data.date, data.grace);
        },

        onSuccess: () => {
            toast.success("Process Complete", { id: "desig2" })
        },
        onError: () => {
            toast.success("Something went wrong", { id: "desig2" })
        }
    })


    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="punch_time"
                        render={({ field }) => (
                            <DatePicker field={field} placeholder="Punch Date" />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="punch_time_string"
                        render={({ field }) => (
                            <TimePickerWrapper label={"Punch Time (24 hr)"} field={field} />
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="user_d"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Employee</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="select employee" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {
                                            users.map((user, index) => (
                                                <SelectItem value={`${user.id}-${user.employee_id}-${user.branch?.id}`} key={index}>{`${user.employee_name}-${user.branch?.branch_name}`}</SelectItem>
                                            ))
                                        }
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="flex justify-end gap-3">
                        <Button type="submit" disabled={saveMutation.isPending}>Create</Button>
                    </div>
                </form>
            </Form>
            <h1 className='text-2xl font-bold'>PROCESS ATTENDANCE</h1>
            <Form {...form2}>
                <form onSubmit={form2.handleSubmit(onSubmit2)} className="space-y-8">
                    <FormField
                        control={form2.control}
                        name="date"
                        render={({ field }) => (
                            <DatePicker field={field} placeholder="Processing Date" />
                        )}
                    />
                    <FormField
                        control={form2.control}
                        name="grace"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>GRACE time before and after</FormLabel>
                                <FormControl>
                                    <Input type='number' placeholder="" {...field} />
                                </FormControl>
                                <FormDescription>
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form2.control}
                        name="shiftId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Shift</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Employee" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {
                                            shifts.map((shift, index) => (
                                                <SelectItem value={shift.id} key={index}>{`${shift.shift_name} -${shift.branch.branch_name}`}</SelectItem>
                                            ))
                                        }
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="flex justify-end gap-3">
                        <Button type="submit" disabled={saveMutation2.isPending}>Process</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default Sample