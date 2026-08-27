import { z } from "zod";

export const startQuizAttemptSchema = z.object({
    quizId: z.uuid("Invalid quiz id")
});
export const submitQuizAttemptSchema = z.object({
        answers: z.array(
            z.object({
                questionId: z.uuid("Invalid question id"),
                answerIds: z.array(
                    z.uuid("Invalid answer id")
                ).min(
                    1,
                    "At least one answer is required"
                )
            })
        ).min(
            1, "At least one question must be answered"
        )
});