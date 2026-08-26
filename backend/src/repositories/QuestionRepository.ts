import prisma from "../config/Prisma";
import { QuestionData } from "../types/Question";

class QuestionRepository {
    public async findAll() {
        return prisma.question.findMany({
            orderBy: [
                {
                    quizId: "asc"
                },
                {
                    orderIndex: "asc"
                }
            ]
        });
    }
    public async findById(id: string) {
        return prisma.question.findUnique({
            where: {
                id
            }
        });
    }
    public async findByQuizAndOrderIndex(
        quizId: string,
        orderIndex: number
    ) {
        return prisma.question.findUnique({
            where: {
                quizId_orderIndex: {
                    quizId,
                    orderIndex
                }
            }
        });
    }
    public async findByQuizId(quizId: string) {
        return prisma.question.findMany({
            where: {
                quizId
            },
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    public async create(data: QuestionData) {
        return prisma.question.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<QuestionData>
    ) {
        return prisma.question.update({
            where: {
                id
            },
            data
        });
    } public async publish(id: string) {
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
        return prisma.question.delete({
            where: {
                id
            }
        });
    }
}

export default new QuestionRepository();