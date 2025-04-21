import React from 'react'
import { StatusCards } from '../StatusCards'
import { LeaveRequestDialog } from './LeaveRequestDialog'
import { LeaveRequest } from '@prisma/client'
import DataTable from '@/components/DataTable'
import { LeaveRequestTableColumns } from '@/app/_datatables/LeaveRequestTable'

const MyRequests = ({ clCycle, myLeaves, totalCls }: { clCycle: number, myLeaves: LeaveRequest[], totalCls: number }) => {

    return (
        <div className='flex flex-col gap-4'>
            <StatusCards clCycle={clCycle} myLeaves={myLeaves} totalCls={totalCls} />
            <div className='flex justify-end'>
                <LeaveRequestDialog />
            </div>
            {/* datatable*/}
            <DataTable columns={LeaveRequestTableColumns} data={myLeaves} />
        </div>
    )
}

export default MyRequests