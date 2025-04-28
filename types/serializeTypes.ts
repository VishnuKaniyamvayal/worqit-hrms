import { Decimal } from "@prisma/client/runtime/library";

export type DecimalToString<T> = {
    [K in keyof T]: T[K] extends Decimal | null
    ? string
    : T[K] extends object
    ? DecimalToString<T[K]>
    : T[K];
};