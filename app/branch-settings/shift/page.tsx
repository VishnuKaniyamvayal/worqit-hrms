import DataTable from '@/components/DataTable'
import React from 'react'
import { shiftTable } from '@/app/_datatables/shifts'
import { getAllShifts } from '@/actions/settings/Shifts'
import { AddShiftDialog } from './_components/AddShiftDialog'


const page = async () => {
    const shiftData = await getAllShifts()
    return (
        <div className='w-full flex flex-col gap-2'>
            <div className='flex justify-end'>
                <AddShiftDialog />
            </div>
            <DataTable
                columns={shiftTable}
                data={shiftData}
            />
        </div>
    )
}

export default page