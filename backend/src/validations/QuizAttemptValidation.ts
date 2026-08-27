import { z } from "zod";

export const startQuizAttemptSchema = z.object({
    body: z.object({
        quizId: z.uuid("Invalid quiz id")
    })
});