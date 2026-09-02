import api from "./axios";

export interface Answer {
    id: string;
    questionId: string;
    content: string;
    isCorrect: boolean;
    orderIndex: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateAnswerData {
    questionId: string;
    content: string;
    isCorrect: boolean;
    orderIndex: number;
}

export interface UpdateAnswerData {
    content: string;
    isCorrect: boolean;
    orderIndex: number;
}

export const getAnswers = async () => {
    const response = await api.get("/answers");
    return response.data;
};

export const getAnswerById = async (id: string) => {
    const response = await api.get(`/answers/${id}`);
    return response.data;
};

export const createAnswer = async (
    data: CreateAnswerData
) => {
    const response = await api.post(
        "/answers",
        data
    );
    return response.data;
};

export const updateAnswer = async (
    id: string,
    data: UpdateAnswerData
) => {
    const response = await api.put(
        `/answers/${id}`,
        data
    );
    return response.data;
};

export const deleteAnswer = async (id: string) => {
    const response = await api.delete(`/answers/${id}`);
    return response.data;
};