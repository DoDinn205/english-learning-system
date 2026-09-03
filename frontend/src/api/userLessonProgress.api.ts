import api from "./axios";

export interface ProgressUser {
    id: string;
    fullName: string;
    email: string;
    status: string;
}

export interface ProgressLesson {
    id: string;
    title: string;
    description: string | null;
    moduleId: string;
}

export interface UserLessonProgress {
    id: string;
    userId: string;
    lessonId: string;
    status: string;
    completedAt: string | null;
    createdAt: string;
    updatedAt: string;
    user: ProgressUser;
    lesson: ProgressLesson;
}

export const getUserLessonProgresses = async () => {
    const response = await api.get(
        "/user-lesson-progress"
    );
    return response.data;
};

export const getMyUserLessonProgress = async () => {
    const response = await api.get(
        "/user-lesson-progress/my"
    );
    return response.data;
};

export const startLesson = async (
    lessonId: string
) => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/start`
    );
    return response.data;
};

export const completeLesson = async (
    lessonId: string
) => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/complete`
    );
    return response.data;
};