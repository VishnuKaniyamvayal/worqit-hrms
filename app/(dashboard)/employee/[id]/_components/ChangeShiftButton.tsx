import React from 'react'
import { ShiftChangeDialog } from './ShiftChangeDialog'

const ChangeShiftButton = ({ userId }: { userId: string }) => {
    return (
        <div>
            <ShiftChangeDialog userId={userId} />
        </div>
    )
}

export default ChangeShiftButton