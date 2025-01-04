"use client"

import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { basicDetailsSchema } from '@/schema/AddEmployee'
import { UserType } from '@prisma/client'
import { Button } from "@/components/ui/button"
import {
    Form
} from "@/components/ui/form"
import FormInputItem from './FormInputItem'
import { basicDetails } from '@/types/FormFields'
import { DatePicker } from '@/components/DatePicker'
import SelectComponent from '@/components/SelectItem'
import { Session } from 'next-auth'

export const formFields: basicDetails[] = [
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
        name: "password",
        placeholder: "Minimum 8 digits",
        label: "Temporary Password",
    },
    {
        name: "confirm_password",
        label: "Re-enter Password",
    },
    {
        name: "date_of_birth",
        label: "Date of Birth",
        placeholder: "Enter a date",
        render: <DatePicker />
    },
    {
        name: "date_of_joining",
        label: "Date of joining",
        placeholder: "Select a Date",
        render: <DatePicker />
    },
    {
        name: "designation",
        label: "Designation",
        placeholder: "Select",
        render: <SelectComponent
            items={[
                {
                    value: "zawxsedcrvftgbyhnujm",
                    name: "SDE 1"
                },
                {
                    value: "zawxsedcrvftgbyh",
                    name: "SDE 2"
                },
                {
                    value: "zawxsedcrvftgbyh5132",
                    name: "SDE 3"
                },
                {
                    value: "sxdvgyhbunijm",
                    name: "LEAD 1"
                },
                {
                    value: "zawxsedcrvftgb",
                    name: "LEAD 2"
                },
            ]}
        />
    },


]

const BasicDetails = ({ session }: { session: Session | null }) => {

    console.log(session);

    // 1. Define your form.
    const form = useForm<z.infer<typeof basicDetailsSchema>>({
        resolver: zodResolver(basicDetailsSchema),
        defaultValues: {
            employee_id: "",
            user_type: UserType.EMPLOYEE,
            employee_name: "",
            mobile_number: "",
            blood_group: "",
            email: "",
            password: "123456789",
            confirm_password: "123456789",
            profile: "",
            dob: "",
            date_of_joining: "",
            branch_id: "",
            designation_id: "",
        },
    })

    return (
        <div className='border rounded-lg flex flex-1 py-4 px-5'>
            <Form {...form}>
                <form className="space-y-8">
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
                        <Button type="submit">Submit</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default BasicDetails