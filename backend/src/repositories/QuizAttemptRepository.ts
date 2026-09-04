import prisma from "../config/Prisma";
import { QuizAttemptData } from "../types/QuizAttempt";

class QuizAttemptRepository {
    public async findAll() {
        return prisma.quizAttempt.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        passingScore: true
                    }
                }
            },
            orderBy: {
                startedAt: "desc"
            }
        });
    }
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
    public async findByIdAndUser(
        id: string,
        userId: string
    ) {
        return prisma.quizAttempt.findFirst({
            where: {
                id,
                userId
            }
        });
    }
    public async createAttemptAnswer(
        attemptId: string,
        questionId: string
    ) {
        return prisma.quizAttemptAnswer.create({
            data: {
                attemptId,
                questionId
            }
        });
    }
    public async createSelectedAnswer(
        attemptAnswerId: string,
        answerId: string
    ) {
        return prisma.quizAttemptSelectedAnswer.create({
            data: {
                attemptAnswerId,
                answerId
            }
        });
    }
    public async submit(
        id: string,
        score: number
    ) {
        return prisma.quizAttempt.update({
            where: {
                id
            },
            data: {
                score,
                submittedAt: new Date()
            }
        });
    }
    public async findDetailById(
        id: string
    ) {
        return prisma.quizAttempt.findUnique({
            where: {
                id
            },
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true
                    }
                },
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        passingScore: true
                    }
                },
                attemptAnswers: {
                    include: {
                        question: {
                            include: {
                                answers: {
                                    orderBy: {
                                        orderIndex: "asc"
                                    }
                                }
                            }
                        },
                        selectedAnswers: {
                            include: {
                                answer: true
                            }
                        }
                    }
                }
            }
        });
    }
    public async findDetailByIdAndUser(
        id: string,
        userId: string
    ) {
        return prisma.quizAttempt.findFirst({
            where: {
                id,
                userId
            },
            include: {
                quiz: {
                    select: {
                        id: true,
                        passingScore: true,
                    }
                },
                attemptAnswers: {
                    include: {
                        question: {
                            include: {
                                answers: {
                                    orderBy: {
                                        orderIndex: "asc"
                                    }
                                }
                            }
                        },
                        selectedAnswers: {
                            include: {
                                answer: true
                            }
                        }
                    }
                }
            }
        });
    }
    public async findAllByUser(userId: string) {
        return prisma.quizAttempt.findMany({
            where: {
                userId
            },
            include: {
                quiz: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        passingScore: true
                    }
                }
            },
            orderBy: {
                startedAt: "desc"
            }
        });
    }
}

export default new QuizAttemptRepository();