import api from "./axios";

export interface Course {
    id: string;
    levelId: string;
    createdBy: string;
    code: string;
    title: string;
    slug: string;
    description: string | null;
    thumbnailId: string | null;
    thumbnail: {
        id: string;
        fileName: string;
        fileUrl: string;
        mimeType: string;
        fileSize: number;
        createdAt: string;
        updatedAt: string;
    } | null;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
    level: {
        id: string;
        code: string;
        name: string;
        description: string | null;
        createdAt: string;
        updatedAt: string;
    };
    modules: CourseModule[];
}

export interface CourseLesson {
    id: string;
    moduleId: string;
    title: string;
    description: string | null;
    content: string | null;
    orderIndex: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CourseModule {
    id: string;
    courseId: string;
    title: string;
    description: string | null;
    orderIndex: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
    lessons: CourseLesson[];
}

export interface CreateCourseData {
    levelId: string;
    code: string;
    title: string;
    slug: string;
    description?: string | null;
    thumbnailId?: string | null;
    isPublished?: boolean;
}

export interface UpdateCourseData {
    levelId?: string;
    code?: string;
    title?: string;
    slug?: string;
    description?: string | null;
    thumbnailId?: string | null;
    isPublished?: boolean;
}

export const getCourses = async () => {
    const response = await api.get("/courses");
    return response.data;
};

export const getCourseById = async (id: string) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
};

export const createCourse = async (
    data: CreateCourseData
) => {
    const response = await api.post(
        "/courses",
        data
    );
    return response.data;
};

export const updateCourse = async (
    id: string,
    data: UpdateCourseData
) => {
    const response = await api.put(
        `/courses/${id}`,
        data
    );
    return response.data;
};

export const deleteCourse = async (id: string) => {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
};