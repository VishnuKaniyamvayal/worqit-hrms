import { z } from "zod";

export const dateFormSchema = z.object({
    fromDate : z.date(),
    toDate:z.date(),
    processMonth : z.string(),
    year:z.number(),
})