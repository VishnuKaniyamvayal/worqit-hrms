"use client"

import React, { useEffect, useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { basicDetailsSchema } from '@/schema/AddEmployee'
import { Branch, Designation, UserType, Weeks } from '@prisma/client'
import { Button } from "@/components/ui/button"
import {
    Form
} from "@/components/ui/form"
import FormInputItem from './FormInputItem'
import { formFieldDetails } from '@/types/FormFields'
import { DatePicker } from '@/components/DatePicker'
import SelectComponent from '@/components/SelectItem'
import { Input } from '@/components/ui/input'
import { useMutation } from '@tanstack/react-query'
import { AddBasicDetails, UpdateBasicDetails } from '@/actions/employees/AddEmployee'
import { toast } from 'sonner'
import { Edit } from 'lucide-react'
import { Session } from 'next-auth'
// eslint-disable-next-line
const BasicDetails = ({ formState, updateFormState, isProfileView = false, branches = [], designations = [], user }: { formState: any, updateFormState: any, isProfileView?: boolean, branches?: Branch[], designations?: any[], user: Session | null }) => {
    const [allDisabled, setAllDisabled] = useState(isProfileView)
    const [filteredDesignations, setFilteredDesignations] = useState<Designation[]>([])

    useEffect(() => {
        const filter = designations.filter((d: Designation) => d.branch_id == user?.user?.branchId)
        setFilteredDesignations(filter)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const formFields: formFieldDetails[] = [
        {
            name: "employee_id",
            placeholder: 'emp123',
            label: "Employee Id",
            description: 'Enter your custom id'
        },
        {
            name: "employee_name",
            placeholder: 'John',
            label: "Employee Name",
        },
        {
            name: "email",
            placeholder: 'person@company.com',
            label: "Email",
        },
        {
            name: "mobile_number",
            placeholder: '+91948768XXXX',
            label: "Mobile Number",
        },
        {
            name: "blood_group",
            placeholder: 'AB+ve',
            label: "Blood Group",
        },
        {
            name: "dob",
            label: "Date of Birth",
            placeholder: "Enter a date",
            render: <DatePicker disabled={allDisabled} />
        },
        {
            name: "date_of_joining",
            label: "Date of joining",
            placeholder: "Select a Date",
            render: <DatePicker disabled={allDisabled} />
        },
        {
            name: "profile",
            label: "Profile Image",
            placeholder: "Select",
            render: <Input type="file" about='select' disabled={allDisabled} />
        },
        {
            name: "week_off",
            label: "Week off Day",
            placeholder: "Select Week",
            render: <SelectComponent
                disabled={allDisabled}
                items={[
                    {
                        name:"Sunday",
                        value:Weeks.SUNDAY
                    },
                    {
                        name:"Monday",
                        value:Weeks.MONDAY
                    },
                    {
                        name:"Tuesday",
                        value:Weeks.TUESDAY
                    },
                    {
                        name:"Wednesday",
                        value:Weeks.WEDNESDAY
                    },
                    {
                        name:"Thursday",
                        value:Weeks.THURSDAY
                    },
                    {
                        name:"Friday",
                        value:Weeks.FRIDAY
                    },
                    {
                        name:"Saturday",
                        value:Weeks.SATURDAY
                    },
                ]}
            />
        }
    ]

    if (!isProfileView && user?.user.role == UserType.ADMIN) {
        formFields.push({
            name: "branch_id",
            label: "Branch",
            placeholder: "Select",
            render: <SelectComponent
                disabled={isProfileView}
                onChange={(value) => {
                    const filter = designations.filter((d: Designation) => d.branch_id == value)
                    setFilteredDesignations(filter)
                }}
                items={branches.map((branch) => ({
                    value: branch.id,
                    name: branch.branch_name
                }))}
            />
        },)
    }

    if (!isProfileView) {
        formFields.push({
            name: "password",
            placeholder: "Minimum 8 digits",
            label: "Temporary Password",
        },
            {
                name: "confirm_password",
                label: "Re-enter Password",
            },
            {
                name: "designation_id",
                label: "Designation",
                placeholder: "Select",
                render: <SelectComponent
                    disabled={allDisabled}
                    items={filteredDesignations.map((designation) => ({
                        value: designation.id,
                        // eslint-disable-next-line
                        name: `${designation.designation} (${(designation as any)?.branch?.branch_name})`
                    }))}
                />
            },
        )
    }
    const form = useForm<z.infer<typeof basicDetailsSchema>>({
        resolver: zodResolver(basicDetailsSchema),
        defaultValues: {
            employee_id: formState["basic"]?.employee_id || "",
            user_type: UserType.EMPLOYEE,
            employee_name: formState["basic"]?.employee_name || "",
            mobile_number: formState["basic"]?.mobile_number || "",
            blood_group: formState["basic"]?.blood_group || "",
            email: formState["basic"]?.email || "",
            password: "123456789",
            confirm_password: "123456789",
            profile: formState["basic"]?.profile || "",
            week_off: formState["basic"]?.week_off ?? Weeks.SUNDAY,
            dob: new Date(),
            date_of_joining: new Date(),
            branch_id: "",
            designation_id: formState["basic"]?.designation_id || "",
        },
    })

    const onSubmit = (values: z.infer<typeof basicDetailsSchema>) => {
        toast.loading("Saving...", { id: "basic-details" });
        if (formState?.["basic"]?.id) {
            updateMutation.mutate({
                form: values,
                user_id: formState?.["basic"]?.id
            })
        }
        else {
            saveMutation.mutate(values)
        }
    }

    const saveMutation = useMutation({
        mutationFn: AddBasicDetails,
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "basic-details" })
            updateFormState("basic", response, true)
        },
        onError: () => {
            toast.success("something went wrong", { id: "basic-details" })
        }
    })

    const updateMutation = useMutation({
        mutationFn: (data: { form: z.infer<typeof basicDetailsSchema>, user_id: string }) => UpdateBasicDetails(data.form, data.user_id),
        onSuccess: (response) => {
            if ("error" in response) {
                toast.error(response.error, { id: "basic-details" });
                return;
            }
            toast.success("Progress Saved", { id: "basic-details" })
            updateFormState("basic", response, true)
        },
        onError: () => {
            toast.error("Something went wrong", { id: "basic-details-u" })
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
                        <Button type="submit"
                            disabled={allDisabled || saveMutation.isPending || updateMutation.isPending}>
                            {!!formState?.["basic"]?.id ? "Update" : "Next"}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default BasicDetails