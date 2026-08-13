import { z } from "zod";
import { UserStatus } from "@prisma/client";

export const createUserSchema = z.object({
    roleId: z.string(),
    rankId: z.string().optional(),
    avatarMediaId: z.string().optional(),
    fullName: z.string().min(1),
    email: z.email(),
    password: z.string().min(6),
    totalXP: z.number().int().optional(),
    status: z.enum(UserStatus).optional()
});

export const updateUserSchema = z.object({
    roleId: z.string().optional(),
    rankId: z.string().nullable().optional(),
    avatarMediaId: z.string().nullable().optional(),
    fullName: z.string().min(1).optional(),
    email: z.email().optional(),
    password: z.string().min(6).optional(),
    totalXP: z.number().int().optional(),
    status: z.enum(UserStatus).optional()
});