import { z } from "zod";

export const addHolidaySchema = z.object({
    date: z.date(),
    is_working_day: z.boolean(),
    description: z.string(),
    branch: z.string(),
})