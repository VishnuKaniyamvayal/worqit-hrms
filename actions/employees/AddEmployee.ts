"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { basicDetailsSchema } from "@/schema/AddEmployee";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import bcrypt from "bcrypt";
import { z } from "zod";

export async function AddBasicDetails(form: z.infer<typeof basicDetailsSchema>) {

    const { success, data } = basicDetailsSchema.safeParse(form)

    const user = await getServerSession(authOptions);

    if (!success) {
        throw new Error("Invalid Data")
    }

    // // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }
    // role validation
    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }
    // role validation
    if (user.user.role == UserType.MANAGER) {
        data.branch_id = user.user.branchId
    }

    const hashedPassword = String(bcrypt.hashSync(data.password, 10))

    const client = getPrismaClient(user.user.tenantId as tenantId);

    const isEmployeeIdPresent = await client.user.findFirst({
        where:{
            employee_id:data.employee_id
        }
    })
    const isEmailPresent = await client.user.findFirst({
        where:{
            email:data.email
        }
    })
    if (isEmployeeIdPresent) {
        return { error: "Employee ID already exists" };
    }
    
    if (isEmailPresent) {
        return { error: "Email already exists" };
    }

    const response = await client.user.create({
        data: {
            employee_id: data.employee_id,
            employee_name: data.employee_name,
            designation_id: data.designation_id,
            user_type: data.user_type,
            mobile_number: data.mobile_number,
            blood_group: data.blood_group,
            email: data.email,
            dob: data.dob,
            branch_id: data.branch_id,
            date_of_joining: data.date_of_joining,
            week_off:data.week_off,
            password: hashedPassword,
        }
    })


    if (!response) {
        throw new Error("Something went wrong")
    }

    return response
}

export async function UpdateBasicDetails(form: z.infer<typeof basicDetailsSchema>, user_id: string) {

    const { success, data } = basicDetailsSchema.safeParse(form)

    const user = await getServerSession(authOptions);

    if (!user_id) {
        throw new Error("Something went wrong")
    }

    if (!success) {
        throw new Error("Invalid Data")
    }

    // // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }
    // role validation
    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    if (user.user.role == UserType.MANAGER) {
        if (data.branch_id !== user.user.branchId) {
            throw new Error("Not authorized");
        }
    }
    const client = getPrismaClient(user.user.tenantId as tenantId);

    const isEmployeeIdPresent = await client.user.findFirst({
        where:{
            employee_id: data.employee_id,
        NOT: {
            id: user_id,
        },
        }
    })
    const isEmailPresent = await client.user.findFirst({
        where:{
            email: data.email,
        NOT: {
            id: user_id,
        },
        }
    })
    if (isEmployeeIdPresent) {
        return { error: "Employee ID already exists" };
    }
    
    if (isEmailPresent) {
        return { error: "Email already exists" };
    }

    const hashedPassword = String(bcrypt.hashSync(data.password, 10))

    const response = await client.user.update({
        where: {
            id: user_id
        },
        data: {
            employee_id: data.employee_id,
            employee_name: data.employee_name,
            designation_id: data.designation_id,
            user_type: data.user_type,
            mobile_number: data.mobile_number,
            blood_group: data.blood_group,
            week_off:data.week_off,
            email: data.email,
            dob: data.dob,
            date_of_joining: data.date_of_joining,
            password: hashedPassword,
        }
    })


    if (!response) {
        return new Error("Something went wrong")
    }

    return response

}