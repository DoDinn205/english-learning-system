export interface AnswerData {
    questionId: string;
    content: string;
    isCorrect: boolean;
    orderIndex: number;
}
export interface UpdateAnswerData {
    content?: string;
    isCorrect?: boolean;
    orderIndex?: number;
}