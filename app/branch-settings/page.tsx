import React from 'react'
import { BranchSettingsForm } from './_components/BranchSettingsForm'
import { Settings, Shield, Speech } from 'lucide-react'
import { getAllBranches } from '@/actions/settings/Branches'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { UserType } from '@prisma/client'
import { getAdminUsers } from '@/actions/settings/BranchSettings'

const page = async () => {

    const branches = await getAllBranches()
    const user = await getServerSession(authOptions)
    const adminUsers = await getAdminUsers();
    const adminUsersList = adminUsers.map((user) => ({ value: user.id, label: (user.employee_name + " - " + user.branch?.branch_name + " - " + user.designation.designation) }));
    console.log(adminUsersList)
    return (
        <div className='w-full'>
            <div className='flex justify-start gap-4 items-center my-4'>
                <h3 className='text-2xl font-bold'>Branch Settings</h3>
                <Settings className='text-primary' />
            </div>
            <BranchSettingsForm adminUsers={adminUsersList} branches={branches} userBranchId={user?.user.branchId as string} userRole={user?.user.role as UserType} />
        </div>
    )
}

export default page