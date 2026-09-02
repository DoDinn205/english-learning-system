import api from "./axios";

export interface Rank {
    id: string;
    name: string;
    minXP: number;
    maxXP: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateRankData {
    name: string;
    minXP: number;
    maxXP: number;
}

export interface UpdateRankData {
    name?: string;
    minXP?: number;
    maxXP?: number;
}

export const getRanks = async () => {
    const response = await api.get("/ranks");
    return response.data;
};

export const getRankById = async (id: string) => {
    const response = await api.get(`/ranks/${id}`);
    return response.data;
};

export const createRank = async (
    data: CreateRankData
) => {
    const response = await api.post(
        "/ranks",
        data
    );
    return response.data;
};

export const updateRank = async (
    id: string,
    data: UpdateRankData
) => {
    const response = await api.put(
        `/ranks/${id}`,
        data
    );
    return response.data;
};

export const deleteRank = async (id: string) => {
    const response = await api.delete(`/ranks/${id}`);
    return response.data;
};