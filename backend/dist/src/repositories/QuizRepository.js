"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class QuizRepository {
    async findAll() {
        return Prisma_1.default.quiz.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.quiz.findUnique({
            where: {
                id
            }
        });
    }
    async findDetailById(id) {
        return Prisma_1.default.quiz.findUnique({
            where: {
                id
            },
            include: {
                questions: {
                    orderBy: {
                        orderIndex: "asc"
                    },
                    include: {
                        answers: {
                            orderBy: {
                                orderIndex: "asc"
                            }
                        }
                    }
                }
            }
        });
    }
    async findStudentDetailById(id) {
        return Prisma_1.default.quiz.findFirst({
            where: {
                id,
                isPublished: true
            },
            select: {
                id: true,
                lessonId: true,
                title: true,
                description: true,
                passingScore: true,
                questions: {
                    orderBy: {
                        orderIndex: "asc"
                    },
                    select: {
                        id: true,
                        content: true,
                        questionType: true,
                        orderIndex: true,
                        answers: {
                            orderBy: {
                                orderIndex: "asc"
                            },
                            select: {
                                id: true,
                                content: true,
                                orderIndex: true
                            }
                        }
                    }
                }
            }
        });
    }
    async create(data) {
        return Prisma_1.default.quiz.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.quiz.update({
            where: {
                id
            },
            data
        });
    }
    async publish(id) {
        return Prisma_1.default.quiz.update({
            where: {
                id
            },
            data: {
                isPublished: true
            }
        });
    }
    async unpublish(id) {
        return Prisma_1.default.quiz.update({
            where: {
                id
            },
            data: {
                isPublished: false
            }
        });
    }
    async delete(id) {
        return Prisma_1.default.quiz.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new QuizRepository();
