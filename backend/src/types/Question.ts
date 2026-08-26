import { QuestionType } from "@prisma/client";

export interface QuestionData {
    quizId: string;
    content: string;
    questionType: QuestionType;
    explanation?: string | null;
    orderIndex: number;
}