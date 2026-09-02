import api from "./axios";

export interface CEFRLevel {
    id: string;
    code: string;
    name: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateCEFRLevelData {
    code: string;
    name: string;
    description: string | null;
}

export interface UpdateCEFRLevelData {
    code?: string;
    name?: string;
    description?: string | null;
}

export const getCEFRLevels = async () => {
    const response = await api.get("/cefr-levels");
    return response.data;
};

export const getCEFRLevelById = async (id: string) => {
    const response = await api.get(`/cefr-levels/${id}`);
    return response.data;
};

export const createCEFRLevel = async (
    data: CreateCEFRLevelData
) => {
    const response = await api.post(
        "/cefr-levels",
        data
    );
    return response.data;
};

export const updateCEFRLevel = async (
    id: string,
    data: UpdateCEFRLevelData
) => {
    const response = await api.put(
        `/cefr-levels/${id}`,
        data
    );
    return response.data;
};

export const deleteCEFRLevel = async (id: string) => {
    const response = await api.delete(`/cefr-levels/${id}`);
    return response.data;
};