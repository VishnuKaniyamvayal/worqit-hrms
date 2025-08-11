"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions"
import { Prisma, UserType } from "@prisma/client";
import { getServerSession } from "next-auth"

export const getGeneratedSalaries = async ({month,branchId}:{month:string,branchId?:string}) =>{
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
                month:month
            },
            include:{
                adjustments:{
                    select:{
                        amount:true,
                        description:true,
                    }
                },
                components:{
                    select:{
                        salary_component:{
                            select:{
                                name:true,
                            }
                        },
                        amount:true
                    }
                },
                user:{
                    select:{
                        employee_name:true,
                        employee_id:true,
                    }
                },
                branch:{
                    select:{
                        branch_name:true
                    }
                }
            }
        }
    }
    else if(session.user.role == UserType.MANAGER){
        condition = {
            where:{
                month:month,
                branch_id:branchId
            },
            include:{
                adjustments:{
                    select:{
                        amount:true,
                        description:true,
                    }
                },
                components:{
                    select:{
                        salary_component:{
                            select:{
                                name:true,
                            }
                        },
                        amount:true
                    }
                },
                user:{
                    select:{
                        employee_name:true,
                        employee_id:true,
                    }
                },
                branch:{
                    select:{
                        branch_name:true
                    }
                }
            }
        }
    }
    else{
        return []
    }
    console.log(condition)
    const response = await getPrismaClient(session.user.tenantId as tenantId).salaryHistory.findMany(condition)
    return response;
}

export type GeneratedSalary = Prisma.SalaryHistoryGetPayload<{
    include: {
      adjustments: {
        select: {
          amount: true;
          description: true;
        };
      };
      components: {
        select: {
          salary_component: {
            select: {
              name: true;
            };
          };
          amount: true;
        };
      };
      user: {
        select: {
          employee_name: true;
          employee_id: true;
        };
      };
      branch: {
        select: {
          branch_name: true;
        };
      };
    };
  }>;  