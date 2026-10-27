"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class StudentDashboardRepository {
    async getUserOverview(userId) {
        return Prisma_1.default.user.findUnique({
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
    async countCompletedLessons(userId) {
        return Prisma_1.default.userLessonProgress.count({
            where: {
                userId,
                status: "COMPLETED"
            }
        });
    }
    async countCompletedQuizzes(userId) {
        return Prisma_1.default.quizAttempt.groupBy({
            by: ["quizId"],
            where: {
                userId,
                submittedAt: {
                    not: null
                }
            }
        });
    }
    async getCourseProgress(userId) {
        const courses = await Prisma_1.default.course.findMany({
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
        return courses.map((course) => {
            const lessons = course.modules.flatMap((module) => module.lessons);
            const totalLessons = lessons.length;
            const completedLessons = lessons.filter((lesson) => lesson.progresses.some((progress) => progress.status ===
                "COMPLETED")).length;
            const progress = totalLessons > 0
                ? Math.round((completedLessons /
                    totalLessons) * 100)
                : 0;
            return {
                id: course.id,
                title: course.title,
                totalLessons,
                completedLessons,
                progress
            };
        });
    }
    async getRecentActivities(userId) {
        return Prisma_1.default.xPHistory.findMany({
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
exports.default = new StudentDashboardRepository();
