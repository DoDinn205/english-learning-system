import { z } from "zod";

export const createRankSchema = z.object({
    name: z.string().min(1),
    minXP: z.number().int().nonnegative(),
    maxXP: z.number().int().nonnegative()
});

export const updateRankSchema = createRankSchema.partial();
