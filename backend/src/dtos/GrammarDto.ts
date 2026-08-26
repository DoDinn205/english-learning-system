export interface CreateGrammarDto {
    lessonId: string;
    title: string;
    explanation: string;
    example?: string | null;
    imageId?: string | null;
}
export interface UpdateGrammarDto {
    lessonId?: string;
    title?: string;
    explanation?: string;
    example?: string | null;
    imageId?: string | null;
}