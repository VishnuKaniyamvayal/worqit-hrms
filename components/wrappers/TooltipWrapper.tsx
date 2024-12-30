"use client"

import React from 'react'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

interface TooltipWrapperProps {
    content: React.ReactNode;
    children: React.ReactNode;
    delayDuration?: number;
    side?: "top" | "right" | "bottom" | "left";
}

const TooltipWrapper = ({
    content,
    children,
    delayDuration = 200,
    side = "top"
}: TooltipWrapperProps) => {
    return (
        <TooltipProvider>
            <Tooltip delayDuration={delayDuration}>
                <TooltipTrigger asChild>
                    {children}
                </TooltipTrigger>
                <TooltipContent side={side}>
                    {content}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}

export default TooltipWrapper