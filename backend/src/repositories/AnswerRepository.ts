import prisma from "../config/Prisma";
import { AnswerData, UpdateAnswerData } from "../types/Answer";

class AnswerRepository {
    public async findAll() {
        return prisma.answer.findMany({
            orderBy: [
                {
                    questionId: "asc"
                },
                {
                    orderIndex: "asc"
                }
            ]
        });
    }
    public async findById(id: string) {
        return prisma.answer.findUnique({
            where: {
                id
            }
        });
    }
    public async findByQuestionId(questionId: string) {
        return prisma.answer.findMany({
            where: {
                questionId
            },
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    public async findByQuestionAndOrderIndex(
        questionId: string,
        orderIndex: number
    ) {
        return prisma.answer.findUnique({
            where: {
                questionId_orderIndex: {
                    questionId,
                    orderIndex
                }
            }
        });
    }
    public async create(data: AnswerData) {
        return prisma.answer.create({
            data
        });
    }
    public async update(
        id: string,
        data: UpdateAnswerData
    ) {
        return prisma.answer.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.answer.delete({
            where: {
                id
            }
        });
    }
}

export default new AnswerRepository();