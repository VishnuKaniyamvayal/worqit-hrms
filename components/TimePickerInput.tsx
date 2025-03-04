
// TimePickerInput.tsx
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TimePickerInputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    picker: "hours" | "minutes" | "seconds";
    date: Date | undefined;
    setDate: (date: Date | undefined) => void;
    onRightFocus?: () => void;
    onLeftFocus?: () => void;
}

const TimePickerInput = React.forwardRef<HTMLInputElement, TimePickerInputProps>(
    (
        {
            className,
            picker,
            date,
            setDate,
            onLeftFocus,
            onRightFocus,
            ...props
        },
        ref
    ) => {
        // Calculate display value from date
        const value = React.useMemo(() => {
            if (!date) return "";

            switch (picker) {
                case "hours":
                    return date.getHours().toString().padStart(2, "0");
                case "minutes":
                    return date.getMinutes().toString().padStart(2, "0");
                case "seconds":
                    return date.getSeconds().toString().padStart(2, "0");
                default:
                    return "";
            }
        }, [date, picker]);

        // Handle input change
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const inputValue = e.target.value;
            const valueAsNumber = Number(inputValue);

            if (isNaN(valueAsNumber)) return;

            const newDate = date ? new Date(date) : new Date();

            switch (picker) {
                case "hours":
                    newDate.setHours(Math.min(23, Math.max(0, valueAsNumber)));
                    break;
                case "minutes":
                case "seconds":
                    const method = picker === "minutes" ? "setMinutes" : "setSeconds";
                    newDate[method](Math.min(59, Math.max(0, valueAsNumber)));
                    break;
            }

            setDate(newDate);
        };

        // Handle keyboard navigation
        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "ArrowRight" && onRightFocus) {
                e.preventDefault();
                onRightFocus();
            } else if (e.key === "ArrowLeft" && onLeftFocus) {
                e.preventDefault();
                onLeftFocus();
            }
        };

        return (
            <Input
                ref={ref}
                id={picker}
                className={cn(
                    "w-16 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
                    className
                )}
                type="number"
                min={0}
                max={picker === "hours" ? 23 : 59}
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                {...props}
            />
        );
    }
);

TimePickerInput.displayName = "TimePickerInput";

export { TimePickerInput };