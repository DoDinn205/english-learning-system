export interface RegisterDto {
    fullName: string;
    email: string;
    password: string;
}
export interface LoginDto {
    email: string;
    password: string;
}
export interface ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}
export interface ForgotPasswordDto {
    email: string;
}
export interface VerifyResetOtpDto {
    email: string;
    otp: string;
}
export interface ResetPasswordDto {
    email: string;
    otp: string;
    newPassword: string;
    confirmPassword: string;
}