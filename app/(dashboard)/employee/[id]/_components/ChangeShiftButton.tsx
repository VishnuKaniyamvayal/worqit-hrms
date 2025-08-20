import React from 'react'
import { ShiftChangeDialog } from './ShiftChangeDialog'
import { getShiftsByBranchId } from '@/actions/settings/Shifts';

const ChangeShiftButton = async ({ userId }: { userId: string }) => {
    const shifts = await getShiftsByBranchId(userId);
    return (
        <div>
            <ShiftChangeDialog userId={userId} shifts={shifts}/>
        </div>
    )
}

export default ChangeShiftButton