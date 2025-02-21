"use client"
import { Button } from '@/components/ui/button'
import React from 'react'
import { TooltipWrapper } from "@/components/providers/ToolTipProvider"
import { Copy } from 'lucide-react'
import { Address } from '@prisma/client'
import { handleCopy } from '@/utils/copyHandler'

const AddressCopyButton = ({ address }: { address?: Address | null }) => {

    const addressToCopy = `${address?.house_number}, \n ${address?.street_name} - ${address?.landmark}, \n ${address?.district} - ${address?.pincode}, \n ${address?.state}, \n ${address?.country}, \n Emergency number: ${address?.emergency_phone}`

    return (
        <TooltipWrapper text='Copy full Address'>
            <Button size={"icon"} onClick={(e) => { handleCopy(e, addressToCopy) }} variant={"ghost"} className='p-0 m-[-5px]'><Copy size={8} /></Button>
        </TooltipWrapper>
    )
}

export default AddressCopyButton