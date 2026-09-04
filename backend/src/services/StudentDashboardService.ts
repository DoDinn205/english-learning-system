import ApiError from "../common/ApiError";

import StudentDashboardRepository from "../repositories/StudentDashboardRepository";

class StudentDashboardService {
    public async getDashboard(
        userId: string
    ) {
        const [
            user,
            completedLessons,
            completedQuizzes,
            courseProgress,
            recentActivities
        ] = await Promise.all([
            StudentDashboardRepository.getUserOverview(userId),
            StudentDashboardRepository.countCompletedLessons(userId),
            StudentDashboardRepository.countCompletedQuizzes(userId),
            StudentDashboardRepository.getCourseProgress(userId),
            StudentDashboardRepository.getRecentActivities(userId)
        ]);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                totalXP: user.totalXP,
                rank: user.rank
                    ? {
                        id: user.rank.id,
                        name: user.rank.name,
                        minXP: user.rank.minXP,
                        maxXP: user.rank.maxXP
                    }
                    : null
            },
            statistics: {
                totalXP: user.totalXP,
                completedLessons,
                completedQuizzes: completedQuizzes.length
            },
            courseProgress,
            recentActivities
        };
    }
}

export default new StudentDashboardService();