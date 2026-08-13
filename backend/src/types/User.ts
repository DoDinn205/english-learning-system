import { UserStatus } from "@prisma/client";

export interface UserData {
    roleId: string;
    rankId?: string;
    avatarMediaId?: string;
    fullName: string;
    email: string;
    password: string;
    totalXP: number;
    status?: UserStatus;
}