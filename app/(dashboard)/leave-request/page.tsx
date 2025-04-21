import React from 'react'
import Leaves from './Leaves'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { BranchSettings } from '@prisma/client'
import { getSettingsByBranchId } from '@/actions/settings/BranchSettings'
import { getMyApprovalQueue, getMyLeaveRequests } from '@/actions/attendance/leaveRequest'

const page = async () => {

    const user = await getServerSession(authOptions)
    const settings = await getSettingsByBranchId(user?.user.branchId as string) as BranchSettings
    const approvers = settings.leave_request_order as string[]
    const emergency_approvers = settings.leave_request_order_emergency as string[]
    const myLeaveRequests = await getMyLeaveRequests()
    const isApprover = approvers.includes(user?.user.id as string) || emergency_approvers.includes(user?.user.id as string)
    const totalCls = Math.floor(settings.casual_leave_per_unit);
    const ApproverQueue = await getMyApprovalQueue()
    return (
        <div>
            <Leaves isApprover={isApprover} ApproverQueue={ApproverQueue} clCycle={settings.casual_leave_months} myLeaves={myLeaveRequests} totalCls={totalCls} />
        </div>
    )
}

export default page