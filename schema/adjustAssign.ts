import { AdjustmentType } from "@prisma/client";
import { z } from "zod";

export const AdjustAssignSchema = z.object({
    salaryHistoryIds: z.array(z.string().cuid()).min(1, "At least one salary process must be selected."),
    description: z.string(),
    type: z.nativeEnum(AdjustmentType),
    amount: z.number(),
    category: z.string().optional(),
});