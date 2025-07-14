"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { FormControl } from "./ui/form"

export function DatePicker({ field, placeholder, disabled = false, futureDates = false, onChange }:
    // eslint-disable-next-line
    { field?: any, placeholder?: string, disabled?: boolean, futureDates?: boolean, onChange?: any }) {
    return (
        <div className="flex">
            <Popover>
                <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                            disabled={disabled}
                            variant={"outline"}
                            className={cn(
                                "w-[240px] pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                            )}
                        >
                            {field.value ? (
                                format(field.value, "PPP")
                            ) : (
                                <span>{placeholder}</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        captionLayout="dropdown-buttons"
                        className="rounded-md border shadow-sm"
                        selected={field.value}
                        onSelect={(e) => onChange?.(e) || field.onChange(e)}
                        disabled={(date) =>
                            (!futureDates && date > new Date()) || date < new Date("1900-01-01")
                        }
                        initialFocus
                    />
                </PopoverContent>
            </Popover>
        </div>
    )
}
