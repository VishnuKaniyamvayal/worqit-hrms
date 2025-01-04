import { UserType } from "@prisma/client";

type roleTypes = {
    [key: string]: UserType[]
}

export const roleProtectedRoutes: roleTypes = {
    "/employees": [UserType.ADMIN, UserType.MANAGER],
    "/add-employee": [UserType.ADMIN, UserType.MANAGER],
};