"use client"

import { addressSchema } from "@/schema/AddEmployee"
import { formFieldDetails } from "@/types/FormFields"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import FormInputItem from "./FormInputItem"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { toast } from "sonner"
import { useMutation } from "@tanstack/react-query"
import { AddAddress, updateAddress } from "@/actions/employees/AddAddress"
import { Session } from "next-auth"
import { useState } from "react"
import { useRouter } from "next/router"

export const formFields: formFieldDetails[] = [
    {
        name: "house_number",
        label: "House Number",
    },
    {
        name: "street_name",
        label: "Street Name",
    },
    {
        name: "landmark",
        label: "Landmark",
    },
    {
        name: "district",
        label: "District",
    },
    {
        name: "state",
        label: "State",
    },
    {
        name: "country",
        label: "Country",
    },
    {
        name: "pincode",
        label: "Pincode",
    },
    {
        name: "emergency_phone",
        label: "Emergency Phone Number",
        description: "Enter the phone number to call in case of an emergency"
    },

]


const AddressDetails = ({ formState, updateFormState }: { session: Session | null, formState: any, updateFormState: any }) => {

    const router = useRouter();

    const form = useForm<z.infer<typeof addressSchema>>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            house_number: formState["address"]?.house_number || "",
            street_name: formState["address"]?.street_name || "",
            landmark: formState["address"]?.landmark || "",
            district: formState["address"]?.district || "",
            state: formState["address"]?.state || "",
            country: formState["address"]?.country || "India",
            pincode: formState["address"]?.pincode || "",
            emergency_phone: formState["address"]?.emergency_phone || ""
        }
    })

    const onSubmit = (values: z.infer<typeof addressSchema>) => {
        toast.loading("Saving...", { id: "add-details" });
        if (formState?.["address"]?.id) {
            updateMutation.mutate({
                form: values,
                id: formState["address"].id
            })
        }
        saveMutation.mutate({
            form: values,
            user_id: formState["basic"].id
        })

        router.push("/employees")

    }

    const updateMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof addressSchema>,
            id: string
        }) => updateAddress(data.form, data.id),

        onSuccess: (response) => {
            toast.success("Progress Saved", { id: "add-details-u" })
            updateFormState("address", response)
        },
        onError: (response) => {
            toast.error("Something went wrong ", { id: "add-details-u" })
        }
    })

    const saveMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof addressSchema>,
            user_id: string
        }) => AddAddress(data.form, data.user_id),
        onSuccess: (response) => {
            toast.success("Progress Saved", { id: "add-details" })
            updateFormState("address", response)

        },
        onError: () => {
            toast.error("Something went wrong", { id: "add-details" })
        }
    })

    return (
        <div className='border rounded-lg flex flex-1 py-4 px-5'>
            <Form {...form}>
                <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-2 lg:grid-cols-4 max-w-[800px] gap-4'>
                        {
                            formFields.map(({ render, ...params }, index) => (
                                <FormInputItem
                                    form={form}
                                    key={index}
                                    {...params}
                                >
                                    {
                                        render ? render : ""
                                    }
                                </FormInputItem>
                            ))}
                    </div>
                    <div className='flex flex-1 justify-end'>
                        <Button type="submit">Create Employee</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default AddressDetails