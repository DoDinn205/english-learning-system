export interface VocabularyData {
    lessonId: string;
    word: string;
    pronunciation?: string | null;
    meaning: string;
    example?: string | null;
    audioUrl?: string | null;
    imageId?: string | null;
    difficulty?: number;
}