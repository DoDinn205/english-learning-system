import prisma from "../config/Prisma";

class AdminDashboardRepository {
    public async getDashboard() {
        const [
            totalUsers,
            totalStudents,
            totalLecturers,
            totalCourses,
            totalEnrollments,
            totalLessons,
            totalQuizzes,
            totalQuizAttempts,
            learningLessons,
            completedLessons,
            learningVocabularies,
            masteredVocabularies,
            publishedCourses,
            unpublishedCourses,
            topUsers
        ] = await Promise.all([
            prisma.user.count(),
            prisma.user.count({
                where: {
                    role: {
                        name: "STUDENT"
                    }
                }
            }),
            prisma.user.count({
                where: {
                    role: {
                        name: "LECTURER"
                    }
                }
            }),
            prisma.course.count(),
            prisma.enrollment.count(),
            prisma.lesson.count(),
            prisma.quiz.count(),
            prisma.quizAttempt.count(),
            prisma.userLessonProgress.count({
                where: {
                    status: "LEARNING"
                }
            }),
            prisma.userLessonProgress.count({
                where: {
                    status: "COMPLETED"
                }
            }),
            prisma.userVocabulary.count({
                where: {
                    status: "LEARNING"
                }
            }),
            prisma.userVocabulary.count({
                where: {
                    status: "MASTERED"
                }
            }),
            prisma.course.count({
                where: {
                    isPublished: true
                }
            }),
            prisma.course.count({
                where: {
                    isPublished: false
                }
            }),
            prisma.user.findMany({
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
        const totalLessonProgress =
            learningLessons + completedLessons;
        const totalVocabularyProgress =
            learningVocabularies + masteredVocabularies;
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

export default new AdminDashboardRepository();