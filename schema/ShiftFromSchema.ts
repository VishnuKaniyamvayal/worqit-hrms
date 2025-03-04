import { z } from "zod";

export const shiftFromSchema = z.object({
    shift_name: z
        .string()
        .min(2, {
            message: "Shift name must be at least 2 characters.",
        })
        .max(30, {
            message: "Shift name must not be longer than 30 characters.",
        }),
    shift_start: z
        .string({
            required_error: "Please select time",
        }),
    shift_end: z
        .string({
            required_error: "Please select time",
        }),
    branch: z
        .string()
})