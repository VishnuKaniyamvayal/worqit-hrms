import { z } from "zod";

export const designationFormSchema = z.object({
    designation: z
        .string()
        .min(2, {
            message: "Designation must be at least 2 characters.",
        })
        .max(30, {
            message: "Designation must not be longer than 30 characters.",
        }),
    branch: z
        .string({
            required_error: "Please select an email to display.",
        }),
})