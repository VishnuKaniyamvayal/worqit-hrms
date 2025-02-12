import Heading from '@/components/Heading'
import React from 'react'
import EmployeeAddForm from './_components/EmployeeAddForm'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'

const page = async () => {
    const user = await getServerSession(authOptions)
    return (
        <div className='w-full gap-4'>
            <Heading heading='Add Employee' />
            <EmployeeAddForm user={user} />
        </div>
    )
}

export default page