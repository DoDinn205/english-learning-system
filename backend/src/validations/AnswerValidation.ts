import { z } from "zod";

export const createAnswerSchema = z.object({
    questionId: z.string().trim().min(1),
    content: z.string().trim().min(1),
    isCorrect: z.boolean(),
    orderIndex: z.number().int().nonnegative()
});
export const updateAnswerSchema = z.object({
    content: z.string().trim().min(1),
    isCorrect: z.boolean(),
    orderIndex: z.number().int().nonnegative()
});