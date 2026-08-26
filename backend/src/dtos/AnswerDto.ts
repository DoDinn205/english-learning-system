export interface CreateAnswerDto {
    questionId: string;
    content: string;
    isCorrect: boolean;
    orderIndex: number;
}
export interface UpdateAnswerDto {
    questionId?: string;
    content?: string;
    isCorrect?: boolean;
    orderIndex?: number;
}