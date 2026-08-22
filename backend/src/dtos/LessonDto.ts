export interface CreateLessonDto {
    moduleId: string;
    title: string;
    description?: string | null;
    content?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}

export interface UpdateLessonDto {
    moduleId?: string;
    title?: string;
    description?: string | null;
    content?: string | null;
    orderIndex?: number;
    isPublished?: boolean;
}