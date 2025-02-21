import { Address } from '@prisma/client'
import React from 'react'

const AdressInfoStatus = ({ addressData }: { addressData?: Address | null }) => {
    return (
        <div className='flex flex-col justify-center my-2'>
            <p className='text-sm '>{addressData?.district}, {addressData?.pincode}</p>
            <p className='text-sm '>{addressData?.state}</p>
            <p className='text-sm '>{addressData?.country}</p>
        </div>
    )
}

export default AdressInfoStatus