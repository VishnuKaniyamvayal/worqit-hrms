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
import { salaryComponentsSchema } from "@/schema/SalaryComponentsFormSchema"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import FormulaBuilder from "./FormulaBuilder"
import { SalaryComponents } from "@prisma/client"
import { createSalaryComponent } from "@/actions/settings/Salary"
import { DecimalToString } from "@/types/serializeTypes"
import { useRouter } from "next/navigation"

type serializedSalaryComponents = DecimalToString<SalaryComponents>

// TODO create a deduction duration

export function SalaryComponentsForm({ salaryComponents }: { salaryComponents: serializedSalaryComponents[] }) {
    const [switchState, setSwitchState] = useState(false)
    const [isDerived, setIsDerived] = useState(false)
    // This can come from your database or API.

    const router = useRouter()

    const form = useForm<z.infer<typeof salaryComponentsSchema>>({
        resolver: zodResolver(salaryComponentsSchema),
        mode: "onChange",
    })

    const onSubmit = (values: z.infer<typeof salaryComponentsSchema>) => {
        toast.loading("Saving...", { id: "sam" });
        saveMutation.mutate(values)
        router.push("/branch-settings/salary")
    }
    const saveMutation = useMutation({
        mutationFn: createSalaryComponent,
        onSuccess: () => {
            toast.success("Component Created", { id: "sam" })
            form.reset()
        },
        onError: () => {
            toast.success("Something went wrong", { id: "sam" })
        }
    })

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Component Name</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter the name of the component (Ex: Rent allowance, Food Allowance).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="short_name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Enter a short name</FormLabel>
                            <FormControl>
                                <Input placeholder="" {...field} />
                            </FormControl>
                            <FormDescription>
                                Enter the short name for the component (Ex: Rent allowance: RA, Food Allowance : FA). This field should be unique
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center gap-2">
                                <FormLabel>Select Component Type</FormLabel>
                                <FormControl>
                                    <div className="flex items-center gap-2">
                                        <Switch
                                            id="type"
                                            checked={field.value}
                                            onCheckedChange={(e) => {
                                                setSwitchState(e);
                                                field.onChange(e)
                                            }}

                                        />
                                        {
                                            switchState ?
                                                <Badge>Addition</Badge> :
                                                <Badge className="bg-red-600 hover:bg-red-500">Deduction</Badge>

                                        }
                                    </div>
                                </FormControl>
                            </div>
                            <FormDescription>
                                Select the type of the component(Addition: adds to salary, Deduction: subtracts from salary).
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex gap-2 items-center">
                    <p>Contains formula ?</p>
                    <Switch
                        id="derived"
                        onCheckedChange={(e) => {
                            setIsDerived(e);
                        }}
                    />
                </div>
                {/* formula builder */}
                {
                    isDerived ?
                        <FormulaBuilder form={form} salaryComponents={salaryComponents} />
                        :
                        <FormField
                            control={form.control}
                            name="default_value"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Default Value</FormLabel>
                                    <FormControl>
                                        <Input placeholder="" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Default Amount (Ex: 500.12)
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                }
                <div className="flex justify-end gap-3">
                    <Button type="submit" disabled={saveMutation.isPending}>Save</Button>
                </div>
            </form>
        </Form>
    )
}