import api from "./axios";

export interface Lesson {
    id: string;
    moduleId: string;
    title: string;
    description: string | null;
    content: string | null;
    orderIndex: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateLessonData {
    moduleId: string;
    title: string;
    description?: string | null;
    content?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}

export interface UpdateLessonData {
    moduleId?: string;
    title?: string;
    description?: string | null;
    content?: string | null;
    orderIndex?: number;
    isPublished?: boolean;
}

export const getLessons = async () => {
    const response = await api.get("/lessons");
    return response.data;
};

export const getLessonById = async (id: string) => {
    const response = await api.get(`/lessons/${id}`);
    return response.data;
};

export const createLesson = async (
    data: CreateLessonData
) => {
    const response = await api.post(
        "/lessons",
        data
    );
    return response.data;
};

export const updateLesson = async (
    id: string,
    data: UpdateLessonData
) => {
    const response = await api.put(
        `/lessons/${id}`,
        data
    );
    return response.data;
};

export const deleteLesson = async (id: string) => {
    const response = await api.delete(`/lessons/${id}`);
    return response.data;
};