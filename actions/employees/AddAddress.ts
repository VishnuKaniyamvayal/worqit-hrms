"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { addressSchema } from "@/schema/AddEmployee";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export async function AddAddress(form: z.infer<typeof addressSchema>, user_id: string) {
    const { success, data } = addressSchema.safeParse(form)

    const user = await getServerSession(authOptions);

    if (!success) {
        throw new Error("Invalid Data")
    }

    // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }
    // role validation
    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    const response = await getPrismaClient(user.user.tenantId as tenantId).address.create({ data })

    if (!response) {
        throw new Error("Something went Wrong");
    }

    // Then update the user with the bank details ID
    const updatedUser = await getPrismaClient(user.user.tenantId as tenantId).user.update({
        where: {
            id: user_id
        },
        data: {
            address_id: response.id,
            is_active: true
        }
    });

    if (!updatedUser) {
        throw new Error("Something Went Wrong")
    }

    return response
}


export async function updateAddress(form: z.infer<typeof addressSchema>, id: string) {

    const { success, data } = addressSchema.safeParse(form)

    const user = await getServerSession(authOptions);

    if (!id) {
        throw new Error("Something went wrong");
    }

    if (!success) {
        throw new Error("Invalid Data")
    }

    // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }

    // role validation
    if (user.user.role !== UserType.ADMIN && user.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    const response = getPrismaClient(user.user.tenantId as tenantId).address.update({
        where: {
            id: id
        },
        data: data
    })

    if (!response) {
        throw new Error('Something went wrong')
    }

    return response
}