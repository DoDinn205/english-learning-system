import api from "./axios";

export interface StudentRank {
    id: string;
    name: string;
    minXP: number;
    maxXP: number;
}

export interface StudentDashboardUser {
    id: string;
    fullName: string;
    totalXP: number;
    rank: StudentRank | null;
}

export interface StudentDashboardStatistics {
    totalXP: number;
    completedLessons: number;
    completedQuizzes: number;
}

export interface CourseProgress {
    id: string;
    title: string;
    totalLessons: number;
    completedLessons: number;
    progress: number;
}

export interface RecentActivity {
    id: string;
    earnedXP: number;
    reason: string;
    createdAt: string;
    lesson: {
        id: string;
        title: string;
    } | null;
    quiz: {
        id: string;
        title: string;
    } | null;
}

export interface StudentDashboard {
    user: StudentDashboardUser;
    statistics: StudentDashboardStatistics;
    courseProgress: CourseProgress[];
    recentActivities: RecentActivity[];
}

export const getStudentDashboard =
    async (): Promise<StudentDashboard> => {
        const response = await api.get(
            "/student-dashboard"
        );
        return response.data.data;
    };