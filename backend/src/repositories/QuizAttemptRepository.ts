import prisma from "../config/Prisma";
import { QuizAttemptData } from "../types/QuizAttempt";

class QuizAttemptRepository {
    public async findById(id: string) {
        return prisma.quizAttempt.findUnique({
            where: {
                id
            }
        });
    }
    public async findLatestByUserAndQuiz(
        userId: string,
        quizId: string
    ) {
        return prisma.quizAttempt.findFirst({
            where: {
                userId,
                quizId
            },
            orderBy: {
                attemptNumber: "desc"
            }
        });
    }
    public async findUnsubmittedByUserAndQuiz(
        userId: string,
        quizId: string
    ) {
        return prisma.quizAttempt.findFirst({
            where: {
                userId,
                quizId,
                submittedAt: null
            },
            orderBy: {
                startedAt: "desc"
            }
        });
    }
    public async create(data: QuizAttemptData) {
        return prisma.quizAttempt.create({
            data: {
                userId: data.userId,
                quizId: data.quizId,
                score: data.score ?? 0,
                attemptNumber: data.attemptNumber ?? 1
            }
        });
    }
}

export default new QuizAttemptRepository();