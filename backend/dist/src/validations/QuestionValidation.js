"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateQuestionSchema = exports.createQuestionSchema = void 0;
const zod_1 = require("zod");
exports.createQuestionSchema = zod_1.z.object({
    quizId: zod_1.z.string().trim().min(1),
    content: zod_1.z.string().trim().min(1),
    questionType: zod_1.z.enum([
        "SINGLE_CHOICE",
        "MULTIPLE_CHOICE"
    ]),
    explanation: zod_1.z.string().trim().nullable().optional(),
    orderIndex: zod_1.z.number().int().nonnegative()
});
exports.updateQuestionSchema = exports.createQuestionSchema.partial();
