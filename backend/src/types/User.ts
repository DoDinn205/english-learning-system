import { UserStatus } from "@prisma/client";

export interface UserData {
    roleId: string;
    rankId?: string | null;
    avatarMediaId?: string | null;
    fullName: string;
    email: string;
    password: string;
    totalXP?: number;
    status?: UserStatus;
}

