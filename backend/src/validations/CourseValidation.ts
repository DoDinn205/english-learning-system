import { z } from "zod";

export const createCourseSchema = z.object({
    levelId: z.string().trim().min(1),
    createdBy: z.string().trim().min(1),
    code: z.string().trim().min(1),
    title: z.string().trim().min(1),
    slug: z.string().trim().min(1),
    description: z.string().trim().nullable().optional(),
    thumbnailId: z.string().trim().nullable().optional(),
    isPublished: z.boolean().optional()
});
export const updateCourseSchema = createCourseSchema.partial();