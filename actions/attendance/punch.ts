// "use server"
// import { getPrismaClient } from "@/lib/prisma"
// import { tenantId } from "@/lib/tenants"
// import { authOptions } from "@/utils/authOptions"
// import { getServerSession } from "next-auth"

// export async function createPunch(userId: string, branchId: string) {

//     const session = await getServerSession(authOptions)

//     if (!userId || !branchId) {
//         throw new Error("Bad request")
//     }

//     const punch = await getPrismaClient(session?.user.tenantId as tenantId).punch.create({
//         data: {
//             branch_id: branchId,
//             user_id: userId
//         }
//     })

//     return !!punch
// }