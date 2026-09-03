import api from "./axios";
export interface XPHistoryUser {
    id: string;
    fullName: string;
    email: string;
    totalXP: number;
    rank: {
        id: string;
        name: string;
    } | null;
}
export interface XPHistoryLesson {
    id: string;
    title: string;
}
export interface XPHistoryQuiz {
    id: string;
    title: string;
}
export interface XPHistory {
    id: string;
    userId: string;
    lessonId: string | null;
    quizId: string | null;
    earnedXP: number;
    reason: string;
    createdAt: string;
    updatedAt: string;
    user: XPHistoryUser;
    lesson: XPHistoryLesson | null;
    quiz: XPHistoryQuiz | null;
}
export const getAllXPHistory = async () => {
    const response = await api.get("/xp-histories");
    return response.data;
};
export const getMyXPHistory = async () => {
    const response = await api.get("/xp-histories/my");
    return response.data;
};