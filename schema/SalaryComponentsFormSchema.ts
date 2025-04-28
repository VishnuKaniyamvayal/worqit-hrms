import { z } from "zod";
import { parse } from "mathjs"

export const salaryComponentsSchema = z.object({
    name: z.string(),
    short_name: z.string().min(2).max(3).refine(name => isAllUppercase(name), { message: "Short name must be in uppercase" }),
    type: z.coerce.boolean(),
    formula: z.string().min(1, { message: "Formula cannot be empty" })
        .refine((formula) => {
            try {
                parse(formula);
                return true
            }
            catch {
                return false
            }
        }, { message: "Invalid Formula" }).optional(),

    // formula text like "base * 0.4" or "pf + hra"
    default_value: z.coerce.number().optional(),
})

function isAllUppercase(name: string) {
    for (const char of name) {
        if (char.charCodeAt(0) < 65 || char.charCodeAt(0) > 90) {
            return false;
        }
    }
    return true;
}