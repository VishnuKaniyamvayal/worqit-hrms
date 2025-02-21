import { BankDetail } from '@prisma/client';
import React from 'react'


export const InfoItem = ({ name, status }: { name: string; status: string }) => {
    return (
        <div className='flex gap-4 justify-between '>
            <p className='text-muted-foreground text-sm'>{name}</p>
            <p className='text-sm'>{status}</p>
        </div>
    )
}

const BankInfoStatus = ({ bankData }: { bankData?: BankDetail | null }) => {
    return (
        <div className='flex flex-col justify-center my-2'>
            <InfoItem name="Bank name:" status={bankData?.bank_name as string} />
            <InfoItem name="IFSC code:" status={bankData?.ifsc_code as string} />
            <InfoItem name="Branch:" status={bankData?.branch as string} />
        </div>
    )
}


export default BankInfoStatus