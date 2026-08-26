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
    public async delete(id: string) {
        return prisma.quiz.delete({
            where: {
                id
            }
        });
    }
}

export default new QuizRepository();