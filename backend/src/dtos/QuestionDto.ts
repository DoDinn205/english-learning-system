import { QuestionType } from "@prisma/client";

export interface CreateQuestionDto {
    quizId: string;
    content: string;
    questionType: QuestionType;
    explanation?: string | null;
    orderIndex: number;
}
export interface UpdateQuestionDto {
    quizId?: string;
    content?: string;
    questionType?: QuestionType;
    explanation?: string | null;
    orderIndex?: number;
}