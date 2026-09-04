import api from "./axios";

export type QuestionType = "SINGLE_CHOICE" | "MULTIPLE_CHOICE";
export interface QuizAnswer {
    id: string;
    content: string;
    orderIndex: number;
}
export interface QuizQuestion {
    id: string;
    content: string;
    questionType: QuestionType;
    explanation?: string | null;
    orderIndex: number;
    answers: QuizAnswer[];
}
export interface StudentQuiz {
    id: string;
    lessonId: string;
    title: string;
    description?: string | null;
    passingScore: number;
    questions: QuizQuestion[];
}
export interface StartQuizAttemptResponse {
    id: string;
    quizId: string;
    attemptNumber: number;
    startedAt: string;
    submittedAt?: string | null;
}
export interface SubmitQuizAnswer {
    questionId: string;
    answerIds: string[];
}
export interface SubmitQuizAttemptResponse {
    id: string;
    score: number;
    submittedAt: string;
}
export interface QuizResultAnswer {
    id: string;
    content: string;
}
export interface QuizResultQuestion {
    questionId: string;
    question: string;
    questionType: QuestionType;
    explanation?: string | null;
    selectedAnswers: QuizResultAnswer[];
    correctAnswers: QuizResultAnswer[];
    isCorrect: boolean;
}
export interface QuizResult {
    id: string;
    quizId: string;
    score: number;
    attemptNumber: number;
    passingScore: number;
    passed: boolean;
    totalQuestions: number;
    correctQuestionCount: number;
    startedAt: string;
    submittedAt: string;
    questions: QuizResultQuestion[];
}
export const getStudentQuiz = async (
    quizId: string
): Promise<StudentQuiz> => {
    const response = await api.get(
        `/quizzes/${quizId}/student`
    );
    return response.data.data;
};
export const startQuizAttempt = async (
    quizId: string
): Promise<StartQuizAttemptResponse> => {
    const response = await api.post(
        "/quiz-attempts/start",
        {
            quizId
        }
    );
    return response.data.data;
};
export const submitQuizAttempt = async (
    attemptId: string,
    answers: SubmitQuizAnswer[]
): Promise<SubmitQuizAttemptResponse> => {
    const response = await api.post(
        `/quiz-attempts/${attemptId}/submit`,
        {
            answers
        }
    );
    return response.data.data;
};
export const getQuizResult = async (
    attemptId: string
): Promise<QuizResult> => {
    const response = await api.get(
        `/quiz-attempts/${attemptId}`
    );
    return response.data.data;
};