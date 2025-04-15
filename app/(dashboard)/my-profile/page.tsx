import React from 'react'
import ProfileSection from '../employee/[id]/ProfileSection'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { getMyProfile } from '@/actions/employees/GetEmployees'

const page = async () => {
    const { userData, shiftName } = await getMyProfile()
    if (!userData) {
        return <div className='flex h-screen w-full justify-center items-center'>
            <h5 className='font-bold'>User Not Found</h5>
        </div>
    }


    return (
        <div>
            <ProfileSection userData={userData} shiftName={shiftName} />
        </div>
    )
}

export default page