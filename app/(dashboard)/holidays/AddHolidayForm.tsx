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
import { AlertDialogCancel } from "@/components/ui/alert-dialog"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { AlertDialogAction } from "@radix-ui/react-alert-dialog"
import { addHolidaySchema } from "@/schema/addHolidaySchema"
import { DatePicker } from "@/components/DatePicker"
import { CreateHoliday } from "@/actions/attendance/holiday"

type holidayFormValues = z.infer<typeof addHolidaySchema>

export function AddHolidayForm({ branches, user, selectedDate }: { branches: Branch[], user: { role: UserType, branch_id: string }, selectedDate: Date }) {

    const defaultValues: Partial<holidayFormValues> = {
        branch: user.role == UserType.MANAGER ? user.branch_id : "",
        date: selectedDate,
        is_working_day: false
    }

    const form = useForm<holidayFormValues>({
        resolver: zodResolver(addHolidaySchema),
        defaultValues,
        mode: "onChange",
    })


    const onSubmit = (values: holidayFormValues) => {
        toast.loading("Saving...", { id: "desig" });
        saveMutation.mutate(values)
    }
    const saveMutation = useMutation({
        mutationFn: CreateHoliday,
        onSuccess: () => {
            toast.success("Progress Saved", { id: "desig" })
        },
        onError: (error) => {
            toast.success(error.message, { id: "desig" })
        }
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Event Name</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter the event Name
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                        <DatePicker field={field} placeholder="Select Date" />
                    )}
                />
                {
                    !!(user.role == UserType.ADMIN) && <FormField
                        control={form.control}
                        name="branch"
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
                <div className="flex justify-end gap-3">
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <Button type="submit" disabled={saveMutation.isPending}><AlertDialogAction>Create</AlertDialogAction></Button>
                </div>
            </form>
        </Form>
    )
}