"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { addHolidaySchema } from "@/schema/addHolidaySchema";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { z } from "zod";

export async function getAllHoliday() {
    const user = await getServerSession(authOptions);

    if (!user || (user.user.role != UserType.ADMIN && user.user.role != UserType.MANAGER)) {
        return []
    }
    // eslint-disable-next-line
    let condition: any = {
        where: {
            is_working_day: false,
        },
        include: {
            branch: true
        }
    }
    if (user.user.role == UserType.MANAGER) {
        condition = {
            where: {
                is_working_day: false,
                branch_id: user.user.branchId as string
            },
            include: {
                branch: true
            }
        }
    }

    return getPrismaClient(user.user.tenantId as tenantId).workCalendar.findMany(condition);

}


export async function CreateHoliday(values: z.infer<typeof addHolidaySchema>) {
    const { success, data } = addHolidaySchema.safeParse(values)
    if (!success) {
        throw new Error("Invalid Data");
    }
    const user = await getServerSession(authOptions)

    if (user?.user.role != UserType.ADMIN && user?.user.role != UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    if (!user) {
        throw new Error("User not authenticated");
    }

    ;

    const isExists = await getPrismaClient(user.user.tenantId as tenantId).workCalendar.findFirst({
        where: {
            date: data.date,
            branch_id: data.branch
        }
    })

    if (isExists) {
        throw new Error("Holiday already exists")
    }

    const response = await getPrismaClient(user.user.tenantId as tenantId).workCalendar.create({
        data: {
            date: data.date,
            branch_id: data.branch,
            description: data.description,
            is_working_day: false,
        }
    })

    if (!response) {
        throw new Error("Something went Wrong");
    }

    return true

}