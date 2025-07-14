import { UserType } from "@prisma/client";

type roleTypes = {
    [key: string]: UserType[]
}

export const roleProtectedRoutes: roleTypes = {
    "/": [UserType.ADMIN, UserType.MANAGER, UserType.CASHIER, UserType.EMPLOYEE],
    "/employees": [UserType.ADMIN, UserType.MANAGER],
    "/add-employee": [UserType.ADMIN, UserType.MANAGER],
    "/employee": [UserType.ADMIN, UserType.MANAGER],
    "/my-attendance": [UserType.ADMIN, UserType.MANAGER, UserType.CASHIER, UserType.EMPLOYEE],
    "/my-": [UserType.ADMIN, UserType.MANAGER, UserType.CASHIER, UserType.EMPLOYEE],
    "/holidays": [UserType.ADMIN, UserType.MANAGER],
    "/branch-settings": [UserType.ADMIN, UserType.MANAGER],
    "/my-profile": [UserType.ADMIN, UserType.MANAGER, UserType.EMPLOYEE, UserType.CASHIER],
    "/leave-request": [UserType.ADMIN, UserType.MANAGER, UserType.EMPLOYEE, UserType.CASHIER],
    "/salary":[UserType.ADMIN, UserType.MANAGER, UserType.EMPLOYEE, UserType.CASHIER],
    "/salaryassign":[UserType.ADMIN, UserType.MANAGER,UserType.CASHIER],
    "/salaryprocess":[UserType.ADMIN, UserType.MANAGER, UserType.ADMIN],
};