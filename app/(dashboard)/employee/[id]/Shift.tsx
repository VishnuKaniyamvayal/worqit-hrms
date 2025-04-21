import React from 'react'
import { DangerWarning } from './_components/DangerWarning'
import { getAllShiftsByUserId } from '@/actions/shifts/getAllShiftsbyUserId'
import ChangeShiftButton from './_components/ChangeShiftButton'
import { userShiftAssignments } from '@/app/_datatables/userShiftAssignments'
import DataTable from '@/components/DataTable'

const Shift = async ({ id }: { id: string }) => {
    const userShifts = await getAllShiftsByUserId(id)
    return (
        <div>
            <DangerWarning></DangerWarning>
            <div className='my-2' >
                <div className='flex w-full flex-1 justify-end my-2'>
                    <ChangeShiftButton userId={id}></ChangeShiftButton>
                </div>
                <h4 className='font-bold my-2'>Shift assignment history</h4>
                <DataTable columns={userShiftAssignments} data={userShifts} />
                {/* TODO */}
                {/* add option to select then shift in the employee add form*/}
                {/* complete the attendance data */}
            </div>
        </div>
    )
}

export default Shift