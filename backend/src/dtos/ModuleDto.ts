export interface CreateModuleDto {
    courseId: string;
    title: string;
    description?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}

export interface UpdateModuleDto {
    courseId?: string;
    title?: string;
    description?: string | null;
    orderIndex?: number;
    isPublished?: boolean;
}