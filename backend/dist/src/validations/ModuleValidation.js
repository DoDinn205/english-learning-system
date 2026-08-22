"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateModuleSchema = exports.createModuleSchema = void 0;
const zod_1 = require("zod");
exports.createModuleSchema = zod_1.z.object({
    courseId: zod_1.z.string().trim().min(1),
    title: zod_1.z.string().trim().min(1),
    description: zod_1.z.string().trim().nullable().optional(),
    orderIndex: zod_1.z.number().int().nonnegative(),
    isPublished: zod_1.z.boolean().optional()
});
exports.updateModuleSchema = exports.createModuleSchema.partial();
