import { HandCoins } from 'lucide-react'
import React from 'react'
import SalaryComponentsForm from './_components/SalaryComponentsForm'

const page = () => {
    return (
        <div className='w-full'>
            <div className='flex justify-start gap-4 items-center my-4'>
                <h3 className='text-2xl font-bold'>Salary Components</h3>
                <HandCoins className='text-primary' />
            </div>

            <SalaryComponentsForm />
        </div>
    )
}

export default page