import { ApproverTableColumns } from '@/app/_datatables/ApprovalTable'
import DataTable from '@/components/DataTable'
import { LeaveRequest } from '@prisma/client'
import React from 'react'

const ApprovalQueue = ({ ApproverQueue }: { ApproverQueue: LeaveRequest[] }) => {
    return (
        <div>
            <h3 className='text-xl font-bold my-5'>Pending requests for approval<></></h3>
            <DataTable columns={ApproverTableColumns} data={ApproverQueue} />
        </div>
    )
}

export default ApprovalQueue