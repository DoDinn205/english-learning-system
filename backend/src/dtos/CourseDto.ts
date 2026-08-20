export interface CreateCourseDto {
    levelId: string;
    createdBy: string;
    code: string;
    title: string;
    slug: string;
    description?: string | null;
    thumbnailId?: string | null;
    isPublished?: boolean;
}
export interface UpdateCourseDto {
    levelId?: string;
    createdBy?: string;
    code?: string;
    title?: string;
    slug?: string;
    description?: string | null;
    thumbnailId?: string | null;
    isPublished?: boolean;
}