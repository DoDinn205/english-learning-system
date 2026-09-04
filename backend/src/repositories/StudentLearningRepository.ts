import prisma from "../config/Prisma";

class StudentLearningRepository {
    public async findCourseLearningData(courseId: string,userId: string) {
        return prisma.course.findFirst({
            where: {
                id: courseId,
                isPublished: true
            },
            include: {
                level: true,
                modules: {
                    where: {
                        isPublished: true
                    },
                    orderBy: {
                        orderIndex: "asc"
                    },
                    include: {
                        lessons: {
                            where: {
                                isPublished: true
                            },
                            orderBy: {
                                orderIndex: "asc"
                            },
                            include: {
                                progresses: {
                                    where: {
                                        userId
                                    },
                                    select: {
                                        status: true,
                                        completedAt: true
                                    }
                                },
                                quizzes: {
                                    where: {
                                        isPublished: true
                                    },
                                    orderBy: {
                                        createdAt: "asc"
                                    },
                                    include: {
                                        attempts: {
                                            where: {
                                                userId,
                                                submittedAt: {
                                                    not: null
                                                }
                                            },
                                            select: {
                                                id: true,
                                                submittedAt: true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }
}

export default new StudentLearningRepository();