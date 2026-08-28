export interface CreateAnswerDto {
    questionId: string;
    content: string;
    isCorrect: boolean;
    orderIndex: number;
}
export interface UpdateAnswerDto {
    content?: string;
    isCorrect?: boolean;
    orderIndex?: number;
}