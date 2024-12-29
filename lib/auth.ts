import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import bcrypt from "bcrypt"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"

export async function hashPassword(password: string) {
    return await bcrypt.hash(password, 10)
}

export async function comparePasswords(password: string, hashedPassword: string) {
    return await bcrypt.compare(password, hashedPassword)
}

export async function checkAuth() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/login")
    }

    return session
}