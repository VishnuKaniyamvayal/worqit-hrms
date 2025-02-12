"use server"
import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { bankDetailsSchema } from "@/schema/AddEmployee"
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod"

export async function AddBankDetails(form: z.infer<typeof bankDetailsSchema>, user_id: string) {

    const { success, data } = bankDetailsSchema.safeParse(form)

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

    const response = await getPrismaClient(user.user.tenantId as tenantId).bankDetail.create({ data })


    if (!response) {
        throw new Error("Something went Wrong");
    }


    // Then update the user with the bank details ID
    const updatedUser = await getPrismaClient(user.user.tenantId as tenantId).user.update({
        where: {
            id: user_id
        },
        data: {
            bank_details_id: response.id
        }
    });

    if (!updatedUser) {
        throw new Error("Something Went Wrong")
    }

    return response

}