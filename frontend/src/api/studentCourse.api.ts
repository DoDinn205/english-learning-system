import api from "./axios";

export interface StudentCourse {
    id: string;
    code: string;
    title: string;
    slug: string;
    description: string | null;
    thumbnail: {
        id: string;
        fileName: string;
        fileUrl: string;
        mimeType: string;
    } | null;
    level: {
        id: string;
        code: string;
        name: string;
    };
    totalModules: number;
    totalLessons: number;
    completedLessons: number;
    progress: number;
    continueLesson: {
        id: string;
        title: string;
        moduleId: string;
        moduleTitle: string;
    } | null;
}
export interface StudentCourseDetail extends StudentCourse {
    level: {
        id: string;
        code: string;
        name: string;
        description: string | null;
    };
    modules: {
        id: string;
        title: string;
        description: string | null;
        orderIndex: number;
        totalLessons: number;
        completedLessons: number;
        progress: number;
    }[];
}
export const getMyCourses = async (): Promise<StudentCourse[]> => {
    const response = await api.get("/student/courses");
    return response.data.data;
};
export const getCourseById = async (
    courseId: string
): Promise<StudentCourseDetail> => {
    const response = await api.get(
        `/student/courses/${courseId}`
    );
    return response.data.data;
};