"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class QuizAttemptRepository {
    async findAll() {
        return Prisma_1.default.quizAttempt.findMany({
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
    async findById(id) {
        return Prisma_1.default.quizAttempt.findUnique({
            where: {
                id
            }
        });
    }
    async findLatestByUserAndQuiz(userId, quizId) {
        return Prisma_1.default.quizAttempt.findFirst({
            where: {
                userId,
                quizId
            },
            orderBy: {
                attemptNumber: "desc"
            }
        });
    }
    async findUnsubmittedByUserAndQuiz(userId, quizId) {
        return Prisma_1.default.quizAttempt.findFirst({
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
    async create(data) {
        return Prisma_1.default.quizAttempt.create({
            data: {
                userId: data.userId,
                quizId: data.quizId,
                score: data.score ?? 0,
                attemptNumber: data.attemptNumber ?? 1
            }
        });
    }
    async findByIdAndUser(id, userId) {
        return Prisma_1.default.quizAttempt.findFirst({
            where: {
                id,
                userId
            }
        });
    }
    async createAttemptAnswer(attemptId, questionId) {
        return Prisma_1.default.quizAttemptAnswer.create({
            data: {
                attemptId,
                questionId
            }
        });
    }
    async createSelectedAnswer(attemptAnswerId, answerId) {
        return Prisma_1.default.quizAttemptSelectedAnswer.create({
            data: {
                attemptAnswerId,
                answerId
            }
        });
    }
    async submit(id, score) {
        return Prisma_1.default.quizAttempt.update({
            where: {
                id
            },
            data: {
                score,
                submittedAt: new Date()
            }
        });
    }
    async findDetailById(id) {
        return Prisma_1.default.quizAttempt.findUnique({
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
    async findDetailByIdAndUser(id, userId) {
        return Prisma_1.default.quizAttempt.findFirst({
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
    async findAllByUser(userId) {
        return Prisma_1.default.quizAttempt.findMany({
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
exports.default = new QuizAttemptRepository();
