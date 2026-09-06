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

export interface ChangePasswordData {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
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

export const changePassword = (
    data: ChangePasswordData
) => {
    return api.put(
        "/auth/change-password",
        data
    );
};

export const forgotPassword = (
    email: string
) => {
    return api.post(
        "/auth/forgot-password",
        {
            email
        }
    );
};


export const verifyResetOtp = (
    email: string,
    otp: string
) => {
    return api.post(
        "/auth/verify-reset-otp",
        {
            email,
            otp
        }
    );
};

export const resetPassword = (
    email: string,
    otp: string,
    newPassword: string,
    confirmPassword: string
) => {
    return api.post(
        "/auth/reset-password",
        {
            email,
            otp,
            newPassword,
            confirmPassword
        }
    );
};



