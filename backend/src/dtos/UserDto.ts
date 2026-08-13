import { UserStatus } from "@prisma/client";

export interface CreateUserDto {
    roleId: string;
    rankId?: string;
    avatarMediaId?: string;
    fullName: string;
    email: string;
    password: string;
    totalXP?: number;
    status?: UserStatus;
}

export interface UpdateUserDto {
    roleId?: string;
    rankId?: string | null;
    avatarMediaId?: string | null;
    fullName?: string;
    email?: string;
    password?: string;
    totalXP?: number;
    status?: UserStatus;
}