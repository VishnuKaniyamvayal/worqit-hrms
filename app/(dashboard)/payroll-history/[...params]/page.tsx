import { GeneratedSalary, getGeneratedSalaries } from '@/actions/salary/getGenerated';
import { payrollAdjustmentTable } from '@/app/_datatables/payrollAdjustmentView';
import DataTable from '@/components/DataTable';
import { authOptions } from '@/utils/authOptions';
import { isConvertibleToNumber } from '@/utils/numbers';
import { UserType } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { notFound } from 'next/navigation';
import React from 'react'

//eslint-disable-next-line
const page = async({params}:{params:{params: string[]}}) => {
    const user = await getServerSession(authOptions)
    if(params.params.length < 2){
        notFound();
    }
    const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"]
    if( !months.includes(params.params[0]) ){
        notFound();
    }
    if(!isConvertibleToNumber(params.params[1])){
        notFound();
    }
    const month = params.params[0];
    let branchId:string = ''
    if(user?.user.role == UserType.MANAGER){
        branchId = user.user.branchId || ''
    }
    const salaryhistory= await getGeneratedSalaries({
        month,
        branchId
    })
    return (
    <div>
        <DataTable columns={payrollAdjustmentTable} data={salaryhistory as GeneratedSalary[]}/>
    </div>
  )
}

export default page