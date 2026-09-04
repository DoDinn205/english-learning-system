import api from "./axios";

export interface User {
    id: string;
    fullName: string;
    email: string;
    role: string;
}

export interface LoginResponse {
    accessToken: string;
    user: User;
}

export interface RegisterData {
    fullName: string;
    email: string;
    password: string;
}

export const login = async (
    email: string,
    password: string
): Promise<LoginResponse> => {
    const response = await api.post(
        "/auth/login",
        {
            email,
            password
        }
    );

    return response.data.data;
};

export const register = async (
    data: RegisterData
) => {
    const response = await api.post(
        "/auth/register",
        data
    );

    return response.data.data;
};