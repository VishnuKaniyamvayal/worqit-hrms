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
import { Input } from '@/components/ui/input'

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
        render: <Input type="date" />
    },
    {
        name: "date_of_joining",
        label: "Date of joining",
        // todo render date time
    },
    {
        name: "designation",
        label: "Date of joining",
        // todo render select
    },


]

const BasicDetails = () => {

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