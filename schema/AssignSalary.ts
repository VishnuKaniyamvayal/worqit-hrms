import { z } from "zod";

export const AssignSalaryFromSchema = z.object({
    component: z.string(),
    user_id: z.string(),
    salary_component_id:z.string(),
    amount: z.coerce.number().optional(),
    isFormula: z.coerce.boolean()
})

// odel UserSalaryComponent {
//     id                  String           @id @default(uuid())
//     user_id             String
//     user                User             @relation(fields: [user_id], references: [id])
//     salary_component_id String
//     salary_component    SalaryComponents @relation(fields: [salary_component_id], references: [id])
//     amount              Decimal? // if no formula then use this
//     isFormula           Boolean          @default(false)
//     @@map("user_salary_component")
//   }