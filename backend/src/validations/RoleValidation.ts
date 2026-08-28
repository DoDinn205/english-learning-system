import { z } from "zod";

export const createRoleSchema = z.object({
    name: z.string().trim().min(1)
});

export const updateRoleSchema = createRoleSchema.partial();