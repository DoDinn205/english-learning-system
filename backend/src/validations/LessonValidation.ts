import { z } from "zod";

export const createLessonSchema = z.object({
    moduleId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().nullable().optional(),
    content: z.string().trim().nullable().optional(),
    orderIndex: z.number().int().nonnegative(),
    isPublished: z.boolean().optional()
});
export const updateLessonSchema = createLessonSchema.partial();