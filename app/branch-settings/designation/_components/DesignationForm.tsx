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
import { designationFormSchema } from "@/schema/designationFormSchema"
import { AddDesignation } from "@/actions/settings/Designations"
import { AlertDialogAction } from "@radix-ui/react-alert-dialog"



type ProfileFormValues = z.infer<typeof designationFormSchema>

export function DesignationForm({ session, branches }: { session: Session | null, branches: Branch[] }) {
    // This can come from your database or API.
    const defaultValues: Partial<ProfileFormValues> = {
        branch: session?.user.role == UserType.MANAGER ? session?.user.branchId : ""
    }

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(designationFormSchema),
        defaultValues,
        mode: "onChange",
    })

    const onSubmit = (values: ProfileFormValues) => {
        toast.loading("Saving...", { id: "desig" });
        saveMutation.mutate(values)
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
                <FormField
                    control={form.control}
                    name="designation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Designation</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter the job title or designation (e.g., Software Engineer, Project Manager).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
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