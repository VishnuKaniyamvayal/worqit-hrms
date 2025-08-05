"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions"
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth"

export const getGeneratedSalaries = async ({fromDate,toDate,month,branchId}:{fromDate:Date,toDate:Date, month:string,branchId?:string}) =>{
    const session = await getServerSession(authOptions);
    
    if(!session){
        return []
    }

    if(session.user.role == UserType.MANAGER && !branchId){
        return []
    }

    if(session.user.role != UserType.ADMIN && session.user.role != UserType.MANAGER){
        return []
    }
    //eslint-disable-next-line
    let condition:any;
    if(session.user.role == UserType.ADMIN){
        condition = {
            where:{
                processed_at:{
                    gte:fromDate,
                    lte:toDate
                },
                month:month
            },
            include:{
                adjustments:true,
                components:true,
                user:{
                    select:{
                        employee_name:true,
                        employee_id:true,
                    }
                }
            }
        }
    }
    else if(session.user.role == UserType.MANAGER){
        condition = {
            where:{
                processed_at:{
                    gte:fromDate,
                    lte:toDate
                },
                month:month,
                branch_id:branchId
            },
            include:{
                adjustments:true,
                components:true,
                user:{
                    select:{
                        employee_name:true,
                        employee_id:true,
                    }
                }
            }
        }
    }
    else{
        return []
    }

    const response = await getPrismaClient(session.user.tenantId as tenantId).salaryHistory.findMany(condition)
    return response;
}