export interface CreateQuizDto {
    lessonId: string;
    title: string;
    description?: string | null;
    passingScore: number;
}
export interface UpdateQuizDto {
    lessonId?: string;
    title?: string;
    description?: string | null;
    passingScore?: number;
}