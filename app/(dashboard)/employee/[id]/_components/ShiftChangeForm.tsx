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
import { Shift } from "@prisma/client"
import { Input } from "@/components/ui/input"
import { useState, useTransition } from "react"
import { useMutation } from "@tanstack/react-query"
import { changeShift, createShiftAssignment } from "@/actions/shifts/changeShift"
import { toast } from "sonner"
import { AlertDialogCancel } from "@/components/ui/alert-dialog"
import { AlertDialogAction } from "@radix-ui/react-alert-dialog"
import { useRouter } from "next/navigation"

const FormSchema = z.object({
    shift: z
        .string({
            required_error: "Select Shifts",
        })
})

export function ShiftChangeForm({ shifts, userId, createMode = false, shiftAssingedCallback }: { shifts: Shift[], userId: string, createMode?: boolean, shiftAssingedCallback?: () => void }) {

    const [isValid, setIsValid] = useState(true)

    const [, startTransition] = useTransition();
    const router = useRouter();

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
    })

    const changeMutation = useMutation({
        mutationFn: (data: {
            newShiftId: string,
            userId: string
        }) => changeShift(data.newShiftId, data.userId),
        onSuccess: () => {
            toast.success("Shift Changed Successfully", { id: "change" })
            startTransition(() => {
                router.refresh()
            })
        },
        onError: (message) => {
            toast.error(message.message, { id: "change" })
        }
    })

    const createMutation = useMutation({
        mutationFn: (data: {
            newShiftId: string,
            userId: string
        }) => createShiftAssignment(data.newShiftId, data.userId),
        onSuccess: () => {
            toast.success("Shift Changed Successfully", { id: "change" })
            if (shiftAssingedCallback) {
                shiftAssingedCallback()
            }
        },
        onError: (message) => {
            toast.error(message.message, { id: "change" })
        }
    })

    function onSubmit(data: z.infer<typeof FormSchema>) {
        if (createMode) {
            createMutation.mutate({
                newShiftId: data.shift,
                userId: userId
            })
        }
        else {
            changeMutation.mutate({
                newShiftId: data.shift,
                userId: userId
            })
        }

    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
                <FormField
                    control={form.control}
                    name="shift"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Shift" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {
                                        shifts.map((shift) => (
                                            <SelectItem key={shift.id} value={shift.id}>{shift.shift_name}</SelectItem>
                                        ))
                                    }
                                </SelectContent>
                            </Select>
                            {
                                !createMode ?
                                    <>
                                        <FormDescription>
                                            Enter <span className="text-primary">{"CHANGE SHIFT"}</span> below inorder to continue
                                        </FormDescription>
                                        <Input onChange={(e) => { if (e.target.value == "CHANGE SHIFT") { setIsValid(false) } else { setIsValid(true) } }} />
                                    </>
                                    :
                                    <FormDescription>
                                        <p className={"text-yellow-800"}>
                                            Warning: You can only Assign only once
                                        </p>
                                    </FormDescription>
                            }
                            <FormMessage />
                        </FormItem>
                    )}
                />
                {
                    createMode ?
                    <Button
                        type="submit" disabled={(isValid && !createMode) || createMutation.isPending || changeMutation.isPending}>
                        {!createMode ? "Change" : "Assign"}
                    </Button>
                    : 
                    <>
                    <AlertDialogCancel className="mr-5">Cancel</AlertDialogCancel>
                    <AlertDialogAction>
                    <Button
                        type="submit" disabled={(isValid && !createMode) || createMutation.isPending || changeMutation.isPending}>
                        {!createMode ? "Change" : "Assign"}
                    </Button>
                    </AlertDialogAction>
                </>
                }
                
            </form>
        </Form>
    )
}
