import { z } from "zod";

export const createRankSchema = z.object({
    name: z.string().min(1),
    minXP: z.number().int(),
    maxXP: z.number().int()
});

export const updateRankSchema = createRankSchema.partial();
