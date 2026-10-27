"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.verifyResetOtpSchema = exports.forgotPasswordSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    fullName: zod_1.z.string().trim().min(1, "Full name is required"),
    email: zod_1.z.email("Invalid email"),
    password: zod_1.z.string().min(6, "Password must be at least 6 characters")
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.email("Invalid email"),
    password: zod_1.z.string().min(1, "Password is required")
});
exports.forgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.email("Invalid email format")
});
exports.verifyResetOtpSchema = zod_1.z.object({
    email: zod_1.z.email("Invalid email format"),
    otp: zod_1.z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits")
});
exports.resetPasswordSchema = zod_1.z.object({
    email: zod_1.z.email("Invalid email format"),
    otp: zod_1.z.string().regex(/^\d{6}$/, "OTP must contain exactly 6 digits"),
    newPassword: zod_1.z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: zod_1.z.string().min(6, "Password must be at least 6 characters")
});
