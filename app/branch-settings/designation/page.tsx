import { getAllDesignations } from '@/actions/settings/Designations'
import DataTable from '@/components/DataTable'
import { designationTable } from '@/app/_datatables/Designations'
import React from 'react'
import { AddDesignationDialog } from './_components/AddDesignationDialog'

const page = async () => {
    const designationData = await getAllDesignations()
    return (
        <div className='w-full flex flex-col gap-2'>
            <div className='flex justify-end'>
                <AddDesignationDialog />
            </div>
            <DataTable
                columns={designationTable}
                data={designationData}
            />
        </div>
    )
}

export default page