import React from 'react'
import { StatusCards } from '../StatusCards'
import { LeaveRequestDialog } from './LeaveRequestDialog'
import { LeaveRequest } from '@prisma/client'
import DataTable from '@/components/DataTable'
import { LeaveRequestTableColumns } from '@/app/_datatables/LeaveRequestTable'

const MyRequests = ({ clCycle, myLeaves, totalLeaves, userTakenCls }: { clCycle: number, myLeaves: LeaveRequest[], totalLeaves: number, userTakenCls: number }) => {

    return (
        <div className='flex flex-col gap-4'>
            <StatusCards userTakenCls={userTakenCls} clCycle={clCycle} myLeaves={myLeaves} totalLeaves={totalLeaves} />
            <div className='flex justify-end'>
                <LeaveRequestDialog />
            </div>
            {/* datatable*/}
            <DataTable columns={LeaveRequestTableColumns} data={myLeaves} />
        </div>
    )
}

export default MyRequests