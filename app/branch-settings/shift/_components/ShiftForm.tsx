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
import { AddDesignation } from "@/actions/settings/Designations"
import { AlertDialogAction } from "@radix-ui/react-alert-dialog"
import { shiftFromSchema } from "@/schema/ShiftFromSchema"
import { TimePickerWrapper } from "@/components/wrappers/TimePickerWrapper"
import { AddShiftDialog } from "./AddShiftDialog"
import { AddShifts } from "@/actions/settings/Shifts"

type ProfileFormValues = z.infer<typeof shiftFromSchema>

export function ShiftForm({ session, branches }: { session: Session | null, branches: Branch[] }) {
    // This can come from your database or API.
    const defaultValues: Partial<ProfileFormValues> = {
        branch: session?.user.role == UserType.MANAGER ? session?.user.branchId : ""
    }

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(shiftFromSchema),
        defaultValues,
        mode: "onChange",
    })

    const onSubmit = (values: ProfileFormValues) => {
        toast.loading("Saving...", { id: "desig" });
        saveMutation.mutate(values)
    }
    const saveMutation = useMutation({
        mutationFn: AddShifts,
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
                <FormField
                    control={form.control}
                    name="shift_name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Shift name</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter the shift Name (e.g., Morning Shift, Night Shift).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="shift_start"
                    render={({ field }) => (
                        <TimePickerWrapper label={"Start time"} field={field} />
                    )}
                />
                <FormField
                    control={form.control}
                    name="shift_end"
                    render={({ field }) => (
                        <TimePickerWrapper description="If the End Time is less than start time it takes the time next day" label={"End Time"} field={field} />
                    )}
                />
                {
                    !!(session?.user.role == UserType.ADMIN) && <FormField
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