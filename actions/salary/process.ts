"use server"
import { tenantId, tenants } from "@/lib/tenants";
import { dateFormSchema } from "@/schema/dateForm";
import { processSalary } from "@/scripts/salary/salary-process"
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export const processEmployeeSalary = async (form: z.infer<typeof dateFormSchema> )=>{
    const { success, data } = dateFormSchema.safeParse(form)
    const user = await getServerSession(authOptions);
    if (!success) {
        throw new Error("Invalid Data")
    }
    // ONLY FOR ADMIN and MANAGER USERS
    if(user?.user.role != UserType.ADMIN && user?.user.role != UserType.MANAGER){
        throw new Error("No Access")
    }
    // authenticate user
    if (!user) {
        throw new Error("User not authenticated");
    }

    const currentTenant = tenants[user.user.tenantId as tenantId];

    try {
        await processSalary( currentTenant ,data.fromDate, data.toDate, user.user.id, data.processMonth, data.year ,user.user.role == UserType.MANAGER ? user.user.branchId : null );
        return form
    } catch (error:unknown) {
        if(error instanceof Error){
            throw new Error(error.message)
        }
        else{
            throw new Error("Something went wrong")
        }
    }
}