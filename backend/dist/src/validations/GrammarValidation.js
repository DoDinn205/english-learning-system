"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateGrammarSchema = exports.createGrammarSchema = void 0;
const zod_1 = require("zod");
exports.createGrammarSchema = zod_1.z.object({
    lessonId: zod_1.z.string().trim().min(1),
    title: zod_1.z.string().trim().min(1),
    explanation: zod_1.z.string().trim().min(1),
    example: zod_1.z.string().trim().nullable().optional(),
    imageId: zod_1.z.string().trim().nullable().optional()
});
exports.updateGrammarSchema = exports.createGrammarSchema.partial();
