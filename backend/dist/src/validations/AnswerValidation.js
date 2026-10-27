"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAnswerSchema = exports.createAnswerSchema = void 0;
const zod_1 = require("zod");
exports.createAnswerSchema = zod_1.z.object({
    questionId: zod_1.z.string().trim().min(1),
    content: zod_1.z.string().trim().min(1),
    isCorrect: zod_1.z.boolean(),
    orderIndex: zod_1.z.number().int().nonnegative()
});
exports.updateAnswerSchema = zod_1.z.object({
    content: zod_1.z.string().trim().min(1),
    isCorrect: zod_1.z.boolean(),
    orderIndex: zod_1.z.number().int().nonnegative()
});
