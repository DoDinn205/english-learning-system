import api from "./axios";

export type QuestionType = "SINGLE_CHOICE" | "MULTIPLE_CHOICE";

export interface Question {
    id: string;
    quizId: string;
    content: string;
    questionType: QuestionType;
    explanation?: string | null;
    orderIndex: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateQuestionData {
    quizId: string;
    content: string;
    questionType: QuestionType;
    explanation?: string | null;
    orderIndex: number;
}

export interface UpdateQuestionData {
    quizId?: string;
    content?: string;
    questionType?: QuestionType;
    explanation?: string | null;
    orderIndex?: number;
}

export const getQuestions = async () => {
    const response = await api.get("/questions");
    return response.data;
};

export const getQuestionById = async (id: string) => {
    const response = await api.get(`/questions/${id}`);
    return response.data;
};

export const createQuestion = async (
    data: CreateQuestionData
) => {
    const response = await api.post(
        "/questions",
        data
    );
    return response.data;
};

export const updateQuestion = async (
    id: string,
    data: UpdateQuestionData
) => {
    const response = await api.put(
        `/questions/${id}`,
        data
    );
    return response.data;
};

export const deleteQuestion = async (id: string) => {
    const response = await api.delete(
        `/questions/${id}`
    );
    return response.data;
};