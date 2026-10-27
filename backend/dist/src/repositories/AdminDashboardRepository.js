"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class AdminDashboardRepository {
    async getDashboard() {
        const [totalUsers, totalStudents, totalLecturers, totalCourses, totalEnrollments, totalLessons, totalQuizzes, totalQuizAttempts, learningLessons, completedLessons, learningVocabularies, masteredVocabularies, publishedCourses, unpublishedCourses, topUsers] = await Promise.all([
            Prisma_1.default.user.count(),
            Prisma_1.default.user.count({
                where: {
                    role: {
                        name: "STUDENT"
                    }
                }
            }),
            Prisma_1.default.user.count({
                where: {
                    role: {
                        name: "LECTURER"
                    }
                }
            }),
            Prisma_1.default.course.count(),
            Prisma_1.default.enrollment.count(),
            Prisma_1.default.lesson.count(),
            Prisma_1.default.quiz.count(),
            Prisma_1.default.quizAttempt.count(),
            Prisma_1.default.userLessonProgress.count({
                where: {
                    status: "LEARNING"
                }
            }),
            Prisma_1.default.userLessonProgress.count({
                where: {
                    status: "COMPLETED"
                }
            }),
            Prisma_1.default.userVocabulary.count({
                where: {
                    status: "LEARNING"
                }
            }),
            Prisma_1.default.userVocabulary.count({
                where: {
                    status: "MASTERED"
                }
            }),
            Prisma_1.default.course.count({
                where: {
                    isPublished: true
                }
            }),
            Prisma_1.default.course.count({
                where: {
                    isPublished: false
                }
            }),
            Prisma_1.default.user.findMany({
                take: 5,
                orderBy: {
                    totalXP: "desc"
                },
                select: {
                    id: true,
                    fullName: true,
                    email: true,
                    totalXP: true,
                    rank: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            })
        ]);
        const totalLessonProgress = learningLessons + completedLessons;
        const totalVocabularyProgress = learningVocabularies + masteredVocabularies;
        return {
            overview: {
                totalUsers,
                totalStudents,
                totalLecturers,
                totalCourses,
                totalEnrollments,
                totalLessons,
                totalQuizzes,
                totalQuizAttempts
            },
            lessonProgress: {
                total: totalLessonProgress,
                learning: learningLessons,
                completed: completedLessons
            },
            vocabularyProgress: {
                total: totalVocabularyProgress,
                learning: learningVocabularies,
                mastered: masteredVocabularies
            },
            courseStatistics: {
                published: publishedCourses,
                unpublished: unpublishedCourses
            },
            topUsers
        };
    }
}
exports.default = new AdminDashboardRepository();
