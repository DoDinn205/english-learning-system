import api from "./axios";

export interface QuizAttemptUser {
    id: string;
    fullName: string;
    email: string;
    status: string;
}

export interface QuizAttemptQuiz {
    id: string;
    title: string;
    description: string | null;
    passingScore: number;
}

export interface QuizAttempt {
    id: string;
    userId: string;
    quizId: string;
    score: number;
    startedAt: string;
    submittedAt: string | null;
    createdAt: string;
    attemptNumber: number;
    updatedAt: string;
    user: QuizAttemptUser;
    quiz: QuizAttemptQuiz;
}

export interface QuizAttemptDetailAnswer {
    id: string;
    content: string;
}

export interface QuizAttemptDetailQuestion {
    questionId: string;
    question: string;
    selectedAnswers: QuizAttemptDetailAnswer[];
    correctAnswers: QuizAttemptDetailAnswer[];
    isCorrect: boolean;
}

export interface QuizAttemptDetail {
    id: string;
    user: {
        id: string;
        fullName: string;
        email: string;
    };
    quiz: {
        id: string;
        title: string;
        description: string | null;
        passingScore: number;
    };
    score: number;
    attemptNumber: number;
    startedAt: string;
    submittedAt: string | null;
    questions: QuizAttemptDetailQuestion[];
}

export interface StartQuizAttemptData {
    quizId: string;
}

export interface SubmitQuizAnswer {
    questionId: string;
    answerIds: string[];
}

export interface SubmitQuizAttemptData {
    answers: SubmitQuizAnswer[];
}

export const getAllQuizAttempts = async () => {
    const response = await api.get("/quiz-attempts");
    return response.data;
};

export const startQuizAttempt = async (
    data: StartQuizAttemptData
) => {
    const response = await api.post(
        "/quiz-attempts/start",
        data
    );
    return response.data;
};

export const submitQuizAttempt = async (
    id: string,
    data: SubmitQuizAttemptData
) => {
    const response = await api.post(
        `/quiz-attempts/${id}/submit`,
        data
    );
    return response.data;
};

export const getQuizAttemptDetail = async (
    id: string
) => {
    const response = await api.get(
        `/quiz-attempts/admin/${id}`
    );
    return response.data;
};

export const getQuizAttemptById = async (
    id: string
) => {
    const response = await api.get(
        `/quiz-attempts/${id}`
    );
    return response.data;
};

export const getQuizAttemptHistory = async () => {
    const response = await api.get(
        "/quiz-attempts/history"
    );
    return response.data;
};