import { z } from "zod";

export const createQuizSchema = z.object({
    lessonId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().nullable().optional(),
    passingScore: z.number().int().min(0).max(100)
});
export const updateQuizSchema = createQuizSchema.partial();