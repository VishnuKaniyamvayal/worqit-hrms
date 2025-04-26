import React from 'react'
import { BranchSettingsForm } from './_components/BranchSettingsForm'
import { Settings } from 'lucide-react'
import { getAllBranches } from '@/actions/settings/Branches'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { BranchSettings, UserType } from '@prisma/client'
import { getAdminUsers, getSettingsByBranchId } from '@/actions/settings/BranchSettings'

const page = async () => {

    // TODO: Create a branch manager assign functionality for admin

    const branches = await getAllBranches()
    const user = await getServerSession(authOptions)
    const currentSettings = await getSettingsByBranchId(user?.user.branchId as string) as BranchSettings
    // eslint-disable-next-line
    const adminUsers = await getAdminUsers() as Array<any>;
    const adminUsersList = adminUsers.map((user) => ({ value: user.id, label: (user?.employee_name + " - " + user.branch?.branch_name + " - " + user.designation.designation) }));
    return (
        <div className='w-full'>
            <div className='flex justify-start gap-4 items-center my-4'>
                <h3 className='text-2xl font-bold'>Branch Settings</h3>
                <Settings className='text-primary' />
            </div>
            <BranchSettingsForm currentSettings={currentSettings} adminUsers={adminUsersList} branches={branches} userRole={user?.user.role as UserType} />
        </div>
    )
}

export default page