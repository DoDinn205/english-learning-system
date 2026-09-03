import prisma from "../config/Prisma";

class UserLessonProgressRepository {
    public async findAll() {
        return prisma.userLessonProgress.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                lesson: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        moduleId: true
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });
    }
    public async findByUserAndLesson(
        userId: string,
        lessonId: string
    ) {
        return prisma.userLessonProgress.findUnique({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            }
        });
    }
    public async create(
        userId: string,
        lessonId: string
    ) {
        return prisma.userLessonProgress.create({
            data: {
                userId,
                lessonId,
                status: "LEARNING"
            }
        });
    }
    public async start(
        userId: string,
        lessonId: string
    ) {
        return prisma.userLessonProgress.update({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            },
            data: {
                status: "LEARNING"
            }
        });
    }
    public async complete(
        userId: string,
        lessonId: string
    ) {
        return prisma.userLessonProgress.update({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            },
            data: {
                status: "COMPLETED",
                completedAt: new Date()
            }
        });
    }
    public async findAllByUser(userId: string) {
        return prisma.userLessonProgress.findMany({
            where: {
                userId
            },
            include: {
                lesson: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        moduleId: true
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });
    }
}

export default new UserLessonProgressRepository();