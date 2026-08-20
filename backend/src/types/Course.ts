export interface CourseData {
    levelId: string;
    createdBy: string;
    code: string;
    title: string;
    slug: string;
    description?: string | null;
    thumbnailId?: string | null;
    isPublished?: boolean;
}