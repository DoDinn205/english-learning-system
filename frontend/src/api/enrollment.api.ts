import api from "./axios";

export interface EnrollmentUser {
    id: string;
    fullName: string;
    email: string;
    status: string;
}

export interface EnrollmentCourse {
    id: string;
    code: string;
    title: string;
    slug: string;
    isPublished: boolean;
}

export interface Enrollment {
    id: string;
    userId: string;
    courseId: string;
    enrolledAt: string;
    user: EnrollmentUser;
    course: EnrollmentCourse;
}

export interface CreateEnrollmentData {
    userId: string;
    courseId: string;
}

export const getEnrollments = async () => {
    const response = await api.get("/enrollments");
    return response.data;
};

export const createEnrollment = async (
    data: CreateEnrollmentData
) => {
    const response = await api.post(
        "/enrollments",
        data
    );
    return response.data;
};

export const deleteEnrollment = async (
    id: string
) => {
    const response = await api.delete(
        `/enrollments/${id}`
    );
    return response.data;
};

export const getMyEnrollments = async () => {
    const response = await api.get(
        "/enrollments/my"
    );
    return response.data;
};

export const enrollCourse = async (
    courseId: string
) => {
    const response = await api.post(
        `/enrollments/${courseId}`
    );
    return response.data;
};

export const unenrollCourse = async (
    courseId: string
) => {
    const response = await api.delete(
        `/enrollments/course/${courseId}`
    );
    return response.data;
};