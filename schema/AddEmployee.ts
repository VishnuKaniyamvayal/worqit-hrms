declare global {
    interface FileList {
        readonly length: number;
        item(index: number): File | null;
        [index: number]: File;
    }
}
import { UserType, Weeks } from "@prisma/client"
import { z } from "zod"

export const basicDetailsSchema = z.object({
    employee_id: z.string().min(1).max(50),
    user_type: z.nativeEnum(UserType),
    employee_name: z.string().min(1).max(50),
    mobile_number: z.string().min(7).max(15), // 7-=> minimum length of mobile in the world, 15=> max length of mobile number in the world
    blood_group: z.string().min(1).max(15),
    email: z.string().email().min(1).max(50),
    confirm_password: z.string().min(8).max(20),
    password: z.string().min(8).max(20),
    profile: z.string(),
    dob: z.date(),
    date_of_joining: z.date(),
    branch_id: z.string(),
    designation_id: z.string(),
    week_off:z.nativeEnum(Weeks)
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

const FILE_SIZE_LIMIT = 1024 * 1024 * 10; // 10mb
const ACCEPTED_IMAGE_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'application/pdf'
]

export const identityDetailsSchema = z.object({
    pan_number: z.string(),
    aadhaar_number: z.string(),
    aadhaar_image: z.any()
        .refine((files) => files?.length >= 1, { message: "This field is required" })
        .refine((files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type), { message: "Invalid file type" })
        .refine((files) => files?.[0]?.size <= FILE_SIZE_LIMIT, { message: "File size should be less than 10mb" }),
    pan_image: z.any()
        .refine((files) => { return (files?.length >= 1) }, { message: "This field is required" })
        .refine((files) => ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type), { message: "Invalid file type" })
        .refine((files) => files?.[0]?.size <= FILE_SIZE_LIMIT, { message: "File size should be less than 10mb" }),
})

export const bankDetailsSchema = z.object({
    bank_name: z.string().min(1).max(50),
    account_holder_name: z.string().min(1).max(50),
    account_number: z.string().min(1).max(50),
    ifsc_code: z.string().min(1).max(50),
    branch: z.string().min(1).max(50)
})

export const addressSchema = z.object({
    house_number: z.string().min(1).max(50),
    street_name: z.string().min(1).max(50),
    landmark: z.string().min(1).max(50),
    district: z.string().min(1).max(50),
    state: z.string().min(1).max(50),
    country: z.string().min(1).max(50),
    pincode: z.string().min(1).max(50),
    emergency_phone: z.string().min(1).max(50)
})