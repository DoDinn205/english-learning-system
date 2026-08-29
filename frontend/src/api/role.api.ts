import api from "./axios";

export interface Role {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
}
export const getRoles = async () => {
    const response = await api.get("/roles");
    return response.data;
};
export const getRoleById = async (id: string) => {
    const response = await api.get(`/roles/${id}`);
    return response.data;
};