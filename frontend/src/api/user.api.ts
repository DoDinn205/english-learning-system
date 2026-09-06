import type { ChangePasswordData } from "./auth.api";
import api from "./axios";

export interface User {
    id: string;
    roleId: string;
    rankId: string | null;
    avatarMediaId: string | null;
    fullName: string;
    email: string;
    totalXP: number;
    status: string;
    createdAt: string;
    updatedAt: string;
};
export interface CreateUserData {
    roleId: string;
    fullName: string;
    email: string;
    password: string;
    avatarMediaId: string | null;
}
export interface UpdateUserData {
    roleId?: string;
    rankId?: string | null;
    avatarMediaId?: string | null;
    fullName?: string;
    email?: string;
    password?: string;
    totalXP?: number;
    status?: string;
}
export const getUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};
export const getUserById = async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};
export const createUser = async (data: CreateUserData) => {
    const response = await api.post("/users", data);
    return response.data;
};
export const updateUser = async (
    id: string,
    data: UpdateUserData
) => {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
};
export const deleteUser = async (id: string) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};
export const getCurrentUser = async () => {
    const response = await api.get("/users/me");
    return response.data;
};
export const updateCurrentUser = async (
    data: UpdateUserData
) => {
    const response = await api.put("/users/me", data);
    return response.data;
};
export const changePassword = (
    data:ChangePasswordData
) => {
    return api.put(
        "/auth/change-password",
        
            data
        
    );
};
