import prisma from "../config/Prisma";
import { LessonData } from "../types/Lesson";

class LessonRepository {
    public async findAll() {
        return prisma.lesson.findMany({
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.lesson.findUnique({
            where: {
                id
            }
        });
    }
    public async findPublishedById(id: string) {
        return prisma.lesson.findFirst({
            where: {
                id,
                isPublished: true
            },
            include: {
                vocabularies: {
                    orderBy: {
                        word: "asc"
                    }
                },
                grammars: {
                    orderBy: {
                        createdAt: "desc"
                    }
                },
                quizzes: {
                    where: {
                        isPublished: true
                    },
                    orderBy: {
                        createdAt: "desc"
                    }
                }
            }
        });
    }
    public async findByModuleAndOrderIndex(
        moduleId: string,
        orderIndex: number
    ) {
        return prisma.lesson.findUnique({
            where: {
                moduleId_orderIndex: {
                    moduleId,
                    orderIndex
                }
            }
        });
    }
    public async create(data: LessonData) {
        return prisma.lesson.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<LessonData>
    ) {
        return prisma.lesson.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.lesson.delete({
            where: {
                id
            }
        });
    }
}

export default new LessonRepository();