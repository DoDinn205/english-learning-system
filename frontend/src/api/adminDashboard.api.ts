import api from "./axios";

export interface DashboardOverview {
    totalUsers: number;
    totalStudents: number;
    totalLecturers: number;
    totalCourses: number;
    totalEnrollments: number;
    totalLessons: number;
    totalQuizzes: number;
    totalQuizAttempts: number;
}

export interface LessonProgress {
    total: number;
    learning: number;
    completed: number;
}

export interface VocabularyProgress {
    total: number;
    learning: number;
    mastered: number;
}

export interface CourseStatistics {
    published: number;
    unpublished: number;
}

export interface DashboardTopUser {
    id: string;
    fullName: string;
    email: string;
    totalXP: number;
    rank: {
        id: string;
        name: string;
    } | null;
}

export interface DashboardData {
    overview: DashboardOverview;
    lessonProgress: LessonProgress;
    vocabularyProgress: VocabularyProgress;
    courseStatistics: CourseStatistics;
    topUsers: DashboardTopUser[];
}

export const getDashboard = async () => {
    const response = await api.get("/admin-dashboard");
    return response.data;
};