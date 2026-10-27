"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiError_1 = __importDefault(require("../common/ApiError"));
const StudentDashboardRepository_1 = __importDefault(require("../repositories/StudentDashboardRepository"));
class StudentDashboardService {
    async getDashboard(userId) {
        const [user, completedLessons, completedQuizzes, courseProgress, recentActivities] = await Promise.all([
            StudentDashboardRepository_1.default.getUserOverview(userId),
            StudentDashboardRepository_1.default.countCompletedLessons(userId),
            StudentDashboardRepository_1.default.countCompletedQuizzes(userId),
            StudentDashboardRepository_1.default.getCourseProgress(userId),
            StudentDashboardRepository_1.default.getRecentActivities(userId)
        ]);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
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
exports.default = new StudentDashboardService();
