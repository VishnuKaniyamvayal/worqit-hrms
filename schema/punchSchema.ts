import { z } from "zod";

export const punchReceiveSchema = z.object({
    employee_id: z.string(),
    date: z.date(),
    time: z.string(),
})