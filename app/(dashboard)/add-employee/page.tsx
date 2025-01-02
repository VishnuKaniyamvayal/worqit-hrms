import Heading from '@/components/Heading'
import React from 'react'
import EmployeeAddForm from './_components/EmployeeAddForm'

const page = () => {
    return (
        <div className='w-full gap-4'>
            <Heading heading='Add Employee' />
            <EmployeeAddForm />
        </div>
    )
}

export default page