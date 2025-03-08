import { Branch, Designation, UserType } from "@prisma/client";

export type Employee = {
    id: string,
    employee_id: string,
    profile: string | null,
    employee_name: string,
    branch?: Branch | null,
    mobile_number: string,
    date_of_joining: Date,
    email: string,
    user_type: UserType,
    designation: Designation,
}