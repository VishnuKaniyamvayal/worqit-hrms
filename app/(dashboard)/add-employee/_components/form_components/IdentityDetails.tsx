"use client"

import { Form } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { identityDetailsSchema } from '@/schema/AddEmployee'
import { formFieldDetails } from '@/types/FormFields'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import FormInputItem from './FormInputItem'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useMutation } from '@tanstack/react-query'
import { AddIdentity, updateIdentity } from '@/actions/employees/AddIdentity'
import { Edit } from 'lucide-react'

// eslint-disable-next-line
const IdentityDetails = ({ formState, updateFormState, isProfileView = false }: { formState: any, updateFormState: any, isProfileView?: boolean }) => {

    const [allDisabled, setAllDisabled] = useState(isProfileView)

    const form = useForm<z.infer<typeof identityDetailsSchema>>({
        resolver: zodResolver(identityDetailsSchema),
        defaultValues: {
            aadhaar_number: formState["identity"]?.aadhaar_number || "",
            pan_number: formState["identity"]?.pan_number || "",
        }
    })

    const formFields: formFieldDetails[] = [
        {
            label: "PAN number",
            name: "pan_number"
        },
        {
            label: "Aadhaar Number",
            name: "aadhaar_number"
        },
        {
            label: "Aadhaar card Image",
            name: "aadhaar_image",
            render: <Input
                type='file'
                disabled={allDisabled}
                {...form.register('aadhaar_image')}
            />
        },
        {
            label: "PAN card Image",
            name: "pan_image",
            render: <Input
                type='file'
                disabled={allDisabled}
                {...form.register('pan_image')}
            />
        },
    ]

    const onSubmit = (values: z.infer<typeof identityDetailsSchema>) => {
        toast.loading("Saving...", { id: "iden-details" });
        if (formState?.["identity"]?.id) {
            updateMutation.mutate({
                form: values,
                id: formState["identity"].id
            })
        }
        else {
            saveMutation.mutate({
                form: values,
                user_id: formState["basic"].id
            })
        }
        updateFormState("identity", {
            pan_number: values.pan_number,
            aadhaar_number: values.aadhaar_number
        })
    }

    const updateMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof identityDetailsSchema>,
            id: string
        }
        ) => {
            const formData = new FormData();
            formData.append('pan_number', data.form.pan_number)
            formData.append('aadhaar_number', data.form.aadhaar_number)

            if (data.form.pan_image?.[0]) {
                formData.append('pan_image', data.form.pan_image[0]);
            }
            if (data.form.aadhaar_image?.[0]) {
                formData.append('aadhaar_image', data.form.aadhaar_image[0]);
            }
            return updateIdentity(formData, data.id)
        },
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "iden-details" })
            updateFormState("identity", response, true)
        },
        onError: () => {
            toast.success("Something went wrong", { id: "iden-details" })
        }
    })

    const saveMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof identityDetailsSchema>,
            user_id: string
        }
        ) => {
            const formData = new FormData();
            formData.append('pan_number', data.form.pan_number)
            formData.append('aadhaar_number', data.form.aadhaar_number)

            if (data.form.pan_image?.[0]) {
                formData.append('pan_image', data.form.pan_image[0]);
            }
            if (data.form.aadhaar_image?.[0]) {
                formData.append('aadhaar_image', data.form.aadhaar_image[0]);
            }
            return AddIdentity(formData, data.user_id)
        },
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "iden-details" })
            updateFormState("identity", response, true)
        },
        onError: () => {
            toast.success("Something went wrong", { id: "iden-details" })
        }
    })

    return (
        <div className='border rounded-lg flex flex-1 py-4 px-5'>
            <Form {...form}>
                <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-2 lg:grid-cols-4 max-w-[800px] gap-4'>
                        {isProfileView &&
                            <div className='col-span-full flex justify-end'>
                                <Button variant={"ghost"} type='button' onClick={() => { setAllDisabled(false) }}><Edit className='text-primary' />Edit</Button>
                            </div>
                        }
                        {
                            formFields.map(({ render, ...params }, index) => (
                                <FormInputItem
                                    form={form}
                                    disabled={allDisabled}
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
                        <Button type="submit" disabled={saveMutation.isPending || updateMutation.isPending || allDisabled}>{!!formState?.["identity"]?.id ? "Update" : "Next"}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default IdentityDetails