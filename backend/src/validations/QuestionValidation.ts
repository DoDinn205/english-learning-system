import { z } from "zod";

export const createQuestionSchema = z.object({
    quizId: z.string().trim().min(1),
    content: z.string().trim().min(1),
    questionType: z.enum([
        "SINGLE_CHOICE",
        "MULTIPLE_CHOICE"
    ]),
    explanation: z.string().trim().nullable().optional(),
    orderIndex: z.number().int().nonnegative()
});
export const updateQuestionSchema = createQuestionSchema.partial();