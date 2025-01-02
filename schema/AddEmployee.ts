"use client"

import { UserType } from "@prisma/client"
import { z } from "zod"

export const basicDetailsSchema = z.object({
    employee_id: z.string().min(1).max(50),
    user_type: z.nativeEnum(UserType).optional(),
    employee_name: z.string().min(1).max(50),
    mobile_number: z.string().min(7).max(15), // 7-=> minimum length of mobile in the world, 15=> max length of mobile number in the world
    blood_group: z.string().min(1).max(15),
    email: z.string().email().min(1).max(50),
    confirm_password: z.string().min(8).max(20),
    password: z.string().min(8).max(20),
    profile: z.string(),
    dob: z.string().datetime(),
    date_of_joining: z.string().datetime(),
    branch_id: z.string(),
    designation_id: z.string(),
    // branch details tab
    // identity_id:z.string(),
    // address_id:z.string(),
    // bank_details_id:z.string(),
}).refine(
    (data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"]
}
)

const filesizeLimit = 1024 * 1024 * 1; // 1mb

const identityDetailsSchema = z.object({
    pan_number: z.string(),
    aadhar_number: z.string(),
    aadhar_image: z.instanceof(File).refine(file => {
        const allowedTypes: { [key: string]: boolean } = {
            "image/jpeg": true,
            "image/png": true,
            "application/pdf": true,
        };
        return allowedTypes[file.type]
    },
        {
            message: "Invalid file type. Allowed types: .jpeg, .png, .pdf"
        }
    ).refine(file => (file.size <= filesizeLimit)),
    pan_image: z.instanceof(File).refine(file => {
        const allowedTypes: { [key: string]: boolean } = {
            "image/jpeg": true,
            "image/png": true,
            "application/pdf": true,
        };
        return allowedTypes[file.type]
    },
        {
            message: "Invalid file type. Allowed types: .jpeg, .png, .pdf"
        }
    ).refine(file => (file.size <= filesizeLimit)),

})

const bankDetailsSchema = z.object({
    bank_name: z.string().min(1).max(50),
    account_holder_name: z.string().min(1).max(50),
    account_number: z.string().min(1).max(50),
    ifsc_code: z.string().min(1).max(50),
    branch: z.string().min(1).max(50)
})

const addressSchema = z.object({
    house_number: z.string().min(1).max(50),
    street_name: z.string().min(1).max(50),
    land_mark: z.string().min(1).max(50),
    district: z.string().min(1).max(50),
    state: z.string().min(1).max(50),
    country: z.string().min(1).max(50),
    pin_code: z.string().min(1).max(50),
    emergency_phone: z.string().min(1).max(50)
})