import prisma from "../config/Prisma";
import { QuizData } from "../types/Quiz";

class QuizRepository {
    public async findAll() {
        return prisma.quiz.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.quiz.findUnique({
            where: {
                id
            }
        });
    }
    public async findDetailById(id: string) {
        return prisma.quiz.findUnique({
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
    public async findStudentDetailById(id: string) {
        return prisma.quiz.findFirst({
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
    public async create(data: QuizData) {
        return prisma.quiz.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<QuizData>
    ) {
        return prisma.quiz.update({
            where: {
                id
            },
            data
        });
    }
    public async publish(id: string) {
        return prisma.quiz.update({
            where: {
                id
            },
            data: {
                isPublished: true
            }
        });
    }
    public async unpublish(id: string) {
        return prisma.quiz.update({
            where: {
                id
            },
            data: {
                isPublished: false
            }
        });
    }
    public async delete(id: string) {
        return prisma.quiz.delete({
            where: {
                id
            }
        });
    }
}

export default new QuizRepository();