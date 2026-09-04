import prisma from "../config/Prisma";

class StudentDashboardRepository {

    public async getUserOverview(
        userId: string
    ) {
        return prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                id: true,
                fullName: true,
                totalXP: true,
                rank: {
                    select: {
                        id: true,
                        name: true,
                        minXP: true,
                        maxXP: true
                    }
                }
            }
        });
    }

    public async countCompletedLessons(
        userId: string
    ) {
        return prisma.userLessonProgress.count({
            where: {
                userId,
                status: "COMPLETED"
            }
        });
    }

    public async countCompletedQuizzes(
        userId: string
    ) {
        return prisma.quizAttempt.groupBy({
            by: ["quizId"],
            where: {
                userId,
                submittedAt: {
                    not: null
                }
            }
        });
    }

    public async getCourseProgress(
        userId: string
    ) {
        const courses =
            await prisma.course.findMany({
                where: {
                    enrollments: {
                        some: {
                            userId
                        }
                    }
                },
                select: {
                    id: true,
                    title: true,
                    modules: {
                        select: {
                            lessons: {
                                select: {
                                    id: true,
                                    progresses: {
                                        where: {
                                            userId
                                        },
                                        select: {
                                            status: true
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            });
        return courses.map(
            (course) => {
                const lessons =
                    course.modules.flatMap(
                        (module) =>
                            module.lessons
                    );
                const totalLessons = lessons.length;
                const completedLessons =
                    lessons.filter(
                        (lesson) =>
                            lesson.progresses.some(
                                (progress) =>
                                    progress.status ===
                                    "COMPLETED"
                            )
                    ).length;
                const progress =
                    totalLessons > 0
                        ? Math.round(
                            (
                                completedLessons /
                                totalLessons
                            ) * 100
                        )
                        : 0;
                return {
                    id: course.id,
                    title: course.title,
                    totalLessons,
                    completedLessons,
                    progress
                };
            }
        );
    }

    public async getRecentActivities(
        userId: string
    ) {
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
            },
            take: 5
        });
    }
}

export default new StudentDashboardRepository();