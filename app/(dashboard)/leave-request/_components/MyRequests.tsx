import React from 'react'
import { StatusCards } from '../StatusCards'
import { LeaveRequestDialog } from './LeaveRequestDialog'

const MyRequests = () => {
    return (
        <div className='flex flex-col gap-4'>
            <StatusCards />
            <div className='flex justify-end'>
                <LeaveRequestDialog />
            </div>
        </div>
    )
}

export default MyRequests