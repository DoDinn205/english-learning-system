import { z } from "zod";

export const registerSchema = z.object({
    fullName: z.string().trim().min(1, "Full name is required"),
    email: z.email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters")
});
export const loginSchema = z.object({
    email: z.email("Invalid email"),
    password: z.string().min(1, "Password is required")
});
export const forgotPasswordSchema = z.object({
    email: z.email("Invalid email format")
});
export const verifyResetOtpSchema = z.object({
    email: z.email("Invalid email format"),
    otp: z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits")
});
export const resetPasswordSchema = z.object({
    email: z.email("Invalid email format"),
    otp: z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters")
});