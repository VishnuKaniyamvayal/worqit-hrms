import Heading from '@/components/Heading'
import React from 'react'
import EmployeeAddForm from './_components/EmployeeAddForm'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/utils/authOptions'
import { getAllBranches } from '@/actions/settings/Branches'
import { getAllDesignations } from '@/actions/settings/Designations'

const page = async () => {
    const user = await getServerSession(authOptions)
    const branches = await getAllBranches()
    const designations = await getAllDesignations()
    return (
        <div className='w-full gap-4'>
            <Heading heading='Add Employee' />
            <EmployeeAddForm user={user} branches={branches} designations={designations} />
        </div>
    )
}

export default page