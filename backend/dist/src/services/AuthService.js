"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const RoleRepository_1 = __importDefault(require("../repositories/RoleRepository"));
const PasswordResetTokenRepository_1 = __importDefault(require("../repositories/PasswordResetTokenRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const Jwt_1 = __importDefault(require("../utils/Jwt"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const MailService_1 = __importDefault(require("./MailService"));
class AuthService {
    async register(fullName, email, password) {
        const existedUser = await UserRepository_1.default.findByEmail(email);
        if (existedUser) {
            throw new ApiError_1.default(409, "Email already exists");
        }
        const studentRole = await RoleRepository_1.default.findByName("STUDENT");
        if (!studentRole) {
            throw new ApiError_1.default(500, "Student role not found");
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        const user = await UserRepository_1.default.create({
            fullName,
            email,
            password: hashedPassword,
            roleId: studentRole.id
        });
        return user;
    }
    async login(email, password) {
        const user = await UserRepository_1.default.findByEmail(email);
        if (!user) {
            throw new ApiError_1.default(401, "Invalid email or password");
        }
        if (user.status !== "ACTIVE") {
            throw new ApiError_1.default(403, "User account is not active");
        }
        const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new ApiError_1.default(401, "Invalid email or password");
        }
        const accessToken = Jwt_1.default.generateAccessToken({
            userId: user.id,
            role: user.role.name
        });
        return {
            accessToken,
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role.name,
                avatar: user.avatar
            }
        };
    }
    async changePassword(userId, currentPassword, newPassword, confirmPassword) {
        if (newPassword !== confirmPassword) {
            throw new ApiError_1.default(400, "New password and confirm password do not match");
        }
        const user = await UserRepository_1.default.findByIdWithPassword(userId);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        const isCurrentPasswordValid = await bcrypt_1.default.compare(currentPassword, user.password);
        if (!isCurrentPasswordValid) {
            throw new ApiError_1.default(400, "Current password is incorrect");
        }
        if (currentPassword === newPassword) {
            throw new ApiError_1.default(400, "New password must be different from current password");
        }
        const hashedPassword = await bcrypt_1.default.hash(newPassword, 10);
        await UserRepository_1.default.update(userId, {
            password: hashedPassword
        });
    }
    async forgotPassword(email) {
        const user = await UserRepository_1.default.findByEmail(email);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
        await PasswordResetTokenRepository_1.default.deleteByUserId(user.id);
        await PasswordResetTokenRepository_1.default.create(user.id, otp, expiresAt);
        await MailService_1.default.sendResetPasswordOtp(user.email, otp);
        return {
            email: user.email
        };
    }
    async verifyResetOtp(email, otp) {
        const user = await UserRepository_1.default.findByEmail(email);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        const passwordResetToken = await PasswordResetTokenRepository_1.default.findValidToken(user.id, otp);
        if (!passwordResetToken) {
            throw new ApiError_1.default(400, "Invalid or expired OTP");
        }
        return true;
    }
    async resetPassword(email, otp, newPassword, confirmPassword) {
        if (newPassword !== confirmPassword) {
            throw new ApiError_1.default(400, "New password and confirm password do not match");
        }
        const user = await UserRepository_1.default.findByEmail(email);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        const passwordResetToken = await PasswordResetTokenRepository_1.default.findValidToken(user.id, otp);
        if (!passwordResetToken) {
            throw new ApiError_1.default(400, "Invalid or expired OTP");
        }
        const hashedPassword = await bcrypt_1.default.hash(newPassword, 10);
        await UserRepository_1.default.update(user.id, {
            password: hashedPassword
        });
        await PasswordResetTokenRepository_1.default.deleteByUserId(user.id);
    }
}
exports.default = new AuthService();
