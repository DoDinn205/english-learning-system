"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCourseSchema = exports.createCourseSchema = void 0;
const zod_1 = require("zod");
exports.createCourseSchema = zod_1.z.object({
    levelId: zod_1.z.string().trim().min(1),
    createdBy: zod_1.z.string().trim().min(1),
    code: zod_1.z.string().trim().min(1),
    title: zod_1.z.string().trim().min(1),
    slug: zod_1.z.string().trim().min(1),
    description: zod_1.z.string().trim().nullable().optional(),
    thumbnailId: zod_1.z.string().trim().nullable().optional(),
    isPublished: zod_1.z.boolean().optional()
});
exports.updateCourseSchema = exports.createCourseSchema.partial();
