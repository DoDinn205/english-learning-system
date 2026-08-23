import { z } from "zod";

export const createVocabularySchema = z.object({
    lessonId: z.string().trim().min(1),
    word: z.string().trim().min(1),
    pronunciation: z.string().trim().nullable().optional(),
    meaning: z.string().trim().min(1),
    example: z.string().trim().nullable().optional(),
    audioUrl: z.string().trim().nullable().optional(),
    imageId: z.string().trim().nullable().optional(),
    difficulty: z.number().int().min(1).max(5).optional()
});
export const updateVocabularySchema = createVocabularySchema.partial();