import { UserType } from "@prisma/client";

type roleTypes = {
    [key: string]: UserType[]
}

export const roleProtectedRoutes: roleTypes = {
    "/employees": [UserType.ADMIN, UserType.MANAGER],
    "/add-employee": [UserType.ADMIN, UserType.MANAGER],
    "/employee": [UserType.ADMIN, UserType.MANAGER],
    "/branch-settings": [UserType.ADMIN, UserType.MANAGER],
    "/my-profile": [UserType.ADMIN, UserType.MANAGER, UserType.EMPLOYEE, UserType.CASHIER]
};