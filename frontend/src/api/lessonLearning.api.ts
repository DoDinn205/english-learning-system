import api from "./axios";

export interface StudentLesson {
    id: string;
    moduleId: string;
    title: string;
    description?: string | null;
    content?: string | null;
    orderIndex: number;
    isPublished: boolean;
}

export interface UserLessonProgress {
    id: string;
    userId: string;
    lessonId: string;
    status: "NOT_STARTED" | "LEARNING" | "COMPLETED";
    startedAt?: string | null;
    completedAt?: string | null;
}

export const getStudentLesson = async (
    lessonId: string
): Promise<StudentLesson> => {
    const response = await api.get(
        `/lessons/${lessonId}/student`
    );
    return response.data.data;
};

export const startLesson = async (
    lessonId: string
): Promise<UserLessonProgress> => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/start`
    );
    return response.data.data;
};

export const completeLesson = async (
    lessonId: string
): Promise<UserLessonProgress> => {
    const response = await api.post(
        `/user-lesson-progress/${lessonId}/complete`
    );
    return response.data.data;
};