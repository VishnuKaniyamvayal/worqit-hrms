import React from 'react'


export const InfoItem = ({ name, status }: { name: string; status: string }) => {
    return (
        <div className='flex gap-4 justify-between '>
            <p className='text-muted-foreground text-sm'>{name}</p>
            <p className='text-sm'>{status}</p>
        </div>
    )
}

const BankInfoStatus = () => {
    return (
        <div className='flex flex-col justify-center my-2'>
            <InfoItem name="Bank name:" status="State Bank Of India" />
            <InfoItem name="IFSC code:" status="SBIN009090" />
            <InfoItem name="Branch:" status="Palakkad" />
        </div>
    )
}


export default BankInfoStatus