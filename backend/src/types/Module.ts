export interface ModuleData {
    courseId: string;
    title: string;
    description?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}