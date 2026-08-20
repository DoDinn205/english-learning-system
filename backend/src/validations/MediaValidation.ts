import { z } from "zod";

export const createMediaSchema = z.object({
    fileName: z.string().trim().min(1),
    fileUrl: z.string().trim().min(1),
    mimeType: z.string().trim().min(1),
    fileSize: z.number().int().nonnegative()
});
export const updateMediaSchema = createMediaSchema.partial();