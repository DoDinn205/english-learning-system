"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateQuizSchema = exports.createQuizSchema = void 0;
const zod_1 = require("zod");
exports.createQuizSchema = zod_1.z.object({
    lessonId: zod_1.z.string().trim().min(1),
    title: zod_1.z.string().trim().min(1),
    description: zod_1.z.string().trim().nullable().optional(),
    passingScore: zod_1.z.number().int().min(0).max(100)
});
exports.updateQuizSchema = exports.createQuizSchema.partial();
