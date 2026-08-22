export interface LessonData {
    moduleId: string;
    title: string;
    description?: string | null;
    content?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}