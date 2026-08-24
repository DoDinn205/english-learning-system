"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLessonSchema = exports.createLessonSchema = void 0;
const zod_1 = require("zod");
exports.createLessonSchema = zod_1.z.object({
    moduleId: zod_1.z.string().trim().min(1),
    title: zod_1.z.string().trim().min(1),
    description: zod_1.z.string().trim().nullable().optional(),
    content: zod_1.z.string().trim().nullable().optional(),
    orderIndex: zod_1.z.number().int().nonnegative(),
    isPublished: zod_1.z.boolean().optional()
});
exports.updateLessonSchema = exports.createLessonSchema.partial();
