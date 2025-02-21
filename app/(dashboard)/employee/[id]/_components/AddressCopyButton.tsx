import { Button } from '@/components/ui/button'
import React from 'react'
import { TooltipWrapper } from "@/components/providers/ToolTipProvider"
import { Copy } from 'lucide-react'

const AddressCopyButton = () => {
    return (
        <TooltipWrapper text='Copy full Address'>
            <Button size={"icon"} variant={"ghost"} className='p-0 m-[-5px]'><Copy size={8} /></Button>
        </TooltipWrapper>
    )
}

export default AddressCopyButton