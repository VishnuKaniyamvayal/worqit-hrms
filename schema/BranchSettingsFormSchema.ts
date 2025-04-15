import { z } from "zod";

export const branchSettingsFormSchema = z.object({
    branch_id: z.string(),
    casual_leave_per_unit: z.number(),
    casual_leave_months: z.number(),
    work_hours_per_day: z.number(),
    punch_grace_minutes: z.number(),
    leave_request_order: z.array(z.string()),
    leave_request_order_emergency: z.array(z.string()),
})