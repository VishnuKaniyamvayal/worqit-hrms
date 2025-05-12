import { getAllSalaryComponents } from '@/actions/settings/Salary'
import { SalaryComponentsTable } from '@/app/_datatables/SalaryComponents/SalaryComponents'
import DataTable from '@/components/DataTable'
import { Button } from '@/components/ui/button'
import { HandCoins } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const page = async () => {

    const salaryComponents = await getAllSalaryComponents()


    return (
        <div>
            <div className='flex justify-between gap-4 items-center my-4 w-full'>
                <div className="flex justify-start gap-4 items-center my-4">
                    <h3 className='text-2xl font-bold'>Salary Components</h3>
                    <HandCoins className='text-primary' />
                    <Link href={'/branch-settings/salary/add'} className='btn btn-primary'>
                        <Button variant={"outline"}>Add Component</Button>
                    </Link>
                </div>

            </div>
            <DataTable columns={SalaryComponentsTable} data={salaryComponents} />
        </div>
    )
}

export default page