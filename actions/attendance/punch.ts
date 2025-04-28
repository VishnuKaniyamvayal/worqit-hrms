"use server"
import { getPrismaClient } from "@/lib/prisma"
import { tenantId } from "@/lib/tenants"
import { authOptions } from "@/utils/authOptions"
import { getServerSession } from "next-auth"

export async function createPunch(user_d: string, punch_time: Date, punch_time_string: string) {

    const session = await getServerSession(authOptions)

    const [hour, minutes, seconds] = punch_time_string.split(":")

    const [user_id, emp_id, branch_id] = user_d.split("-")

    punch_time.setHours(parseInt(hour))
    punch_time.setMinutes(parseInt(minutes))
    punch_time.setSeconds(parseInt(seconds))

    const punch = await getPrismaClient(session?.user.tenantId as tenantId).punch.create({
        data: {
            branch_id: branch_id,
            punch_time: punch_time,
            user_id: user_id,
            emp_id: emp_id
        }
    })

    return !!punch
}