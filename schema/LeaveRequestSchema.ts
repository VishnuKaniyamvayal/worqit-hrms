import { z } from "zod";

export const leaveRequestSchema = z.object({
    from_date: z.date(),
    to_date: z.date(),
    reason: z.string(),
    isEmergency: z.coerce.boolean(),
})