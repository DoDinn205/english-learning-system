import { z } from "zod"

export const createGrammarSchema = z.object({
    lessonId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    explanation: z.string().trim().min(1),
    example: z.string().trim().nullable().optional(),
    imageId: z.string().trim().nullable().optional()
});
export const updateGrammarSchema = createGrammarSchema.partial();