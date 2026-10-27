"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.submitQuizAttemptSchema = exports.startQuizAttemptSchema = void 0;
const zod_1 = require("zod");
exports.startQuizAttemptSchema = zod_1.z.object({
    quizId: zod_1.z.uuid("Invalid quiz id")
});
exports.submitQuizAttemptSchema = zod_1.z.object({
    answers: zod_1.z.array(zod_1.z.object({
        questionId: zod_1.z.uuid("Invalid question id"),
        answerIds: zod_1.z.array(zod_1.z.uuid("Invalid answer id")).min(1, "At least one answer is required")
    })).min(1, "At least one question must be answered")
});
