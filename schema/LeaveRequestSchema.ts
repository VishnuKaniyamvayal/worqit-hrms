import { z } from "zod";

export const leaveRequestSchema = z.object({
    is_one_day: z.coerce.boolean(),
    is_half_day: z.coerce.boolean(),
    half_time: z.string().optional(), // 1 => morning 2 => evining
    from_date: z.date(),
    to_date: z.date(),
    reason: z.string(),
    isEmergency: z.coerce.boolean(),
})