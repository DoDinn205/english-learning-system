import { z } from "zod";

export const createCEFRLevelSchema = z.object({
    code: z.enum(["A1","A2","B1","B2","C1","C2"]),
    name: z.string().min(1),
    description: z.string().min(1),
});

export const updateCEFRLevelSchema = z.object({
    code: z.enum(["A1","A2","B1","B2","C1","C2"]).optional(),
    name: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
})