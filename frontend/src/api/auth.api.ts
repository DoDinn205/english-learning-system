import api from "./axios";

export interface LoginResponse {
    accessToken: string;
    user: {
        id: string;
        fullName: string;
        email: string;
        role: string;
    };
}

export const login = async (
    email: string,
    password: string
) => {
    const response = await api.post("/auth/login", {
        email,
        password
    });

    return response.data.data;
};