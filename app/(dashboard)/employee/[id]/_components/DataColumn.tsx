"use client"

import React from 'react'
import { TooltipWrapper } from "@/components/providers/ToolTipProvider"
import { handleCopy } from '@/utils/copyHandler';

interface props {
    icon: React.ReactNode,
    isCopy?: boolean
    name: string
    data: string
    tooltipText?: string
}

const DataColumn = ({ icon, name, data, tooltipText, isCopy = true }: props) => {

    return (
        <TooltipWrapper text={isCopy ? (tooltipText || 'Click to copy') : ""}>
            <div onClick={(e) => {
                if (isCopy) {
                    handleCopy(e, data)
                }
            }} className='flex flex-col items-center py-2 col-span-1 justify-center hover:cursor-pointer'>
                <div className='flex flex-col items-start'>
                    <div className='flex gap-1'>
                        {icon}
                        <p className='text-muted-foreground text-[10px]'>{name}</p>
                    </div>
                    <h6 className='text-xs'>{data}</h6>
                </div>
            </div>
        </TooltipWrapper>
    )
}

export default DataColumn