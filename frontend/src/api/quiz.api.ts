import api from "./axios";

export interface Quiz {
    id: string;
    lessonId: string;
    title: string;
    description?: string | null;
    passingScore: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateQuizData {
    lessonId: string;
    title: string;
    description?: string | null;
    passingScore: number;
}

export interface UpdateQuizData {
    lessonId?: string;
    title?: string;
    description?: string | null;
    passingScore?: number;
}

export const getQuizzes = async () => {
    const response = await api.get("/quizzes");
    return response.data;
};

export const getQuizById = async (id: string) => {
    const response = await api.get(`/quizzes/${id}`);
    return response.data;
};

export const getQuizDetailById = async (id: string) => {
    const response = await api.get(`/quizzes/${id}/detail`);
    return response.data;
};

export const getStudentQuizDetailById = async (id: string) => {
    const response = await api.get(`/quizzes/${id}/student`);
    return response.data;
};

export const createQuiz = async (
    data: CreateQuizData
) => {
    const response = await api.post(
        "/quizzes",
        data
    );
    return response.data;
};

export const updateQuiz = async (
    id: string,
    data: UpdateQuizData
) => {
    const response = await api.put(
        `/quizzes/${id}`,
        data
    );
    return response.data;
};

export const publishQuiz = async (id: string) => {
    const response = await api.post(
        `/quizzes/${id}/publish`
    );
    return response.data;
};

export const unpublishQuiz = async (id: string) => {
    const response = await api.post(
        `/quizzes/${id}/unpublish`
    );
    return response.data;
};

export const deleteQuiz = async (id: string) => {
    const response = await api.delete(
        `/quizzes/${id}`
    );
    return response.data;
};