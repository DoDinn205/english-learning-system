import prisma from "../config/Prisma";

class XPHistoryRepository {
    public async create(
        userId: string,
        earnedXP: number,
        reason: string,
        lessonId?: string,
        quizId?: string
    ) {
        return prisma.xPHistory.create({
            data: {
                userId,
                lessonId,
                quizId,
                earnedXP,
                reason
            }
        });
    }
    public async findAllByUser(userId: string) {
        return prisma.xPHistory.findMany({
            where: {
                userId
            },
            include: {
                lesson: {
                    select: {
                        id: true,
                        title: true
                    }
                },
                quiz: {
                    select: {
                        id: true,
                        title: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async findByUserAndLesson(
        userId: string,
        lessonId: string
    ) {
        return prisma.xPHistory.findFirst({
            where: {
                userId,
                lessonId
            }
        });
    }
    public async findByUserAndQuiz(
        userId: string,
        quizId: string
    ) {
        return prisma.xPHistory.findFirst({
            where: {
                userId,
                quizId
            }
        });
    }
}

export default new XPHistoryRepository();