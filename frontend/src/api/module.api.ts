import api from "./axios";

export interface Module {
    id: string;
    courseId: string;
    title: string;
    description: string | null;
    orderIndex: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateModuleData {
    courseId: string;
    title: string;
    description?: string | null;
    orderIndex: number;
    isPublished?: boolean;
}

export interface UpdateModuleData {
    courseId?: string;
    title?: string;
    description?: string | null;
    orderIndex?: number;
    isPublished?: boolean;
}

export const getModules = async () => {
    const response = await api.get("/modules");
    return response.data;
};

export const getModuleById = async (id: string) => {
    const response = await api.get(`/modules/${id}`);
    return response.data;
};

export const createModule = async (
    data: CreateModuleData
) => {
    const response = await api.post(
        "/modules",
        data
    );
    return response.data;
};

export const updateModule = async (
    id: string,
    data: UpdateModuleData
) => {
    const response = await api.put(
        `/modules/${id}`,
        data
    );
    return response.data;
};

export const deleteModule = async (id: string) => {
    const response = await api.delete(`/modules/${id}`);
    return response.data;
};