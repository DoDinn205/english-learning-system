import { z } from "zod";

export const createModuleSchema = z.object({
    courseId: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().nullable().optional(),
    orderIndex: z.number().int().nonnegative(),
    isPublished: z.boolean().optional()
});
export const updateModuleSchema = createModuleSchema.partial();