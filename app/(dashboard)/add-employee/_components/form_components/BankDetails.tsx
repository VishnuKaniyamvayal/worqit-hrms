"use client"

import { Form } from '@/components/ui/form'
import { bankDetailsSchema } from '@/schema/AddEmployee'
import { formFieldDetails } from '@/types/FormFields'
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import FormInputItem from './FormInputItem'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useMutation } from '@tanstack/react-query'
import { AddBankDetails, updateBankDetails } from '@/actions/employees/AddBankDetails'
import { Edit } from 'lucide-react'

const formFields: formFieldDetails[] = [
    {
        name: "bank_name",
        label: "Bank name",
        description: "Enter your bank name",
        placeholder: "Ex: SBI",
    },
    {
        name: "account_holder_name",
        label: "Account holder name",
    },
    {
        name: "account_number",
        label: "Account Number",
    },
    {
        name: "ifsc_code",
        label: "IFSC Code",
    },
    {
        name: "branch",
        label: "Branch",
    },
]
// eslint-disable-next-line
const BankDetails = ({ formState, updateFormState, isProfileView = false }: { formState: any, updateFormState: any, isProfileView?: boolean }) => {
    const [allDisabled, setAllDisabled] = useState(isProfileView)


    const form = useForm<z.infer<typeof bankDetailsSchema>>({
        resolver: zodResolver(bankDetailsSchema),
        defaultValues: {
            account_holder_name: formState["bank"]?.account_holder_name || "",
            account_number: formState["bank"]?.account_number || "",
            bank_name: formState["bank"]?.bank_name || "",
            branch: formState["bank"]?.branch || "",
            ifsc_code: formState["bank"]?.ifsc_code || "",
        },
    })

    const onSubmit = (values: z.infer<typeof bankDetailsSchema>) => {
        toast.loading("Saving...", { id: "basic-details" });
        if (formState?.["bank"]?.id) {
            updateMutation.mutate({ form: values, id: formState["bank"].id })
        }
        else {
            saveMutation.mutate({
                form: values,
                user_id: formState["basic"].id
            })
        }
    }

    const updateMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof bankDetailsSchema>,
            id: string
        }) => updateBankDetails(data.form, data.id),
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "bank-details-u" })
            updateFormState("bank", response, true)
        },
        onError: () => {
            toast.error("Something went wrong", { id: "bank-details-u" })
        }
    })

    const saveMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof bankDetailsSchema>,
            user_id: string
        }) => AddBankDetails(data.form, data.user_id),
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "bank-details" })
            updateFormState("bank", response, true)
        },
        onError: () => {
            toast.error("Something Went Wrong", { id: "bank-details" })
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
                                    disabled={allDisabled}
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
                        <Button type="submit" disabled={saveMutation.isPending || updateMutation.isPending || allDisabled}>{!!formState?.["bank"]?.id ? "Update" : "Next"}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default BankDetails