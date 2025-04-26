"use client";

import * as React from "react";
import { TimePicker } from "../Timepicker";
import { FormControl, FormDescription, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

interface Props {
    // eslint-disable-next-line
    field: any;
    label: string;
    description?: string
}

export function TimePickerWrapper({ field, label, description }: Props) {
    const [date, setDate] = React.useState<Date | undefined>(() => {
        if (field.value) {
            const [hours, minutes, seconds] = field.value.split(':').map(Number);
            const newDate = new Date();
            newDate.setHours(hours || 0);
            newDate.setMinutes(minutes || 0);
            newDate.setSeconds(seconds || 0);
            return newDate;
        }
        return undefined;
    });
    return (
        <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <TimePicker
                    field={field}
                    setDate={setDate}
                    date={date}
                />
            </FormControl>
            <FormDescription>
                {description}
            </FormDescription>
            <FormMessage />
        </FormItem>
    );
}
