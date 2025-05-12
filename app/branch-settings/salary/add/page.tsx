import { HandCoins } from 'lucide-react'
import React from 'react'
import { SalaryComponentsForm } from './_components/SalaryComponentsForm'
import { getAllSalaryComponents } from '@/actions/settings/Salary'


const page = async () => {

    const salaryComponents = await getAllSalaryComponents()

    return (
        <div className='w-full'>
            <div className='flex justify-start gap-4 items-center my-4'>
                <h3 className='text-2xl font-bold'>Add Salary Component</h3>
                <HandCoins className='text-primary' />
            </div>
            <SalaryComponentsForm salaryComponents={salaryComponents} />
        </div>
    )
}

export default page