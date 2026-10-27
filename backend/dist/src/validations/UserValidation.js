"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
const client_1 = require("@prisma/client");
exports.createUserSchema = zod_1.z.object({
    roleId: zod_1.z.string(),
    rankId: zod_1.z.string().optional().optional(),
    avatarMediaId: zod_1.z.string().optional(),
    fullName: zod_1.z.string().min(1),
    email: zod_1.z.email(),
    password: zod_1.z.string().min(6),
    status: zod_1.z.enum(client_1.UserStatus).optional()
});
exports.updateUserSchema = zod_1.z.object({
    roleId: zod_1.z.string().optional(),
    rankId: zod_1.z.string().nullable().optional(),
    avatarMediaId: zod_1.z.string().nullable().optional(),
    fullName: zod_1.z.string().min(1).optional(),
    email: zod_1.z.email().optional(),
    password: zod_1.z.string().min(6).optional(),
    totalXP: zod_1.z.number().int().optional(),
    status: zod_1.z.enum(client_1.UserStatus).optional()
});
