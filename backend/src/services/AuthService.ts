import UserRepository from "../repositories/UserRepository";
import RoleRepository from "../repositories/RoleRepository";
import PasswordResetTokenRepository from "../repositories/PasswordResetTokenRepository";
import ApiError from "../common/ApiError";
import Jwt from "../utils/Jwt";
import bcrypt from "bcrypt";
import MailService from "./MailService";

class AuthService {
    public async register(
        fullName: string,
        email: string,
        password: string
    ) {
        const existedUser = await UserRepository.findByEmail(email);
        if (existedUser) {
            throw new ApiError(
                409,
                "Email already exists"
            );
        }
        const studentRole = await RoleRepository.findByName("STUDENT");
        if (!studentRole) {
            throw new ApiError(
                500,
                "Student role not found"
            );
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await UserRepository.create({
            fullName,
            email,
            password: hashedPassword,
            roleId: studentRole.id
        });
        return user;
    }
    public async login(
        email: string,
        password: string
    ) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new ApiError(
                401,
                "Invalid email or password"
            );
        }
        if (user.status !== "ACTIVE") {
            throw new ApiError(
                403,
                "User account is not active"
            );
        }
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );
        if (!isPasswordValid) {
            throw new ApiError(
                401,
                "Invalid email or password"
            );
        }
        const accessToken = Jwt.generateAccessToken({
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
    public async changePassword(
        userId: string,
        currentPassword: string,
        newPassword: string,
        confirmPassword: string
    ) {
        if (newPassword !== confirmPassword) {
            throw new ApiError(
                400,
                "New password and confirm password do not match"
            );
        }
        const user = await UserRepository.findByIdWithPassword(
            userId
        );
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        const isCurrentPasswordValid = await bcrypt.compare(
            currentPassword,
            user.password
        );
        if (!isCurrentPasswordValid) {
            throw new ApiError(
                400,
                "Current password is incorrect"
            );
        }
        if (currentPassword === newPassword) {
            throw new ApiError(
                400,
                "New password must be different from current password"
            );
        }
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );
        await UserRepository.update(userId, {
            password: hashedPassword
        });
    }
    public async forgotPassword(email: string) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        const otp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();
        const expiresAt = new Date(
            Date.now() + 10 * 60 * 1000
        );
        await PasswordResetTokenRepository.deleteByUserId(
            user.id
        );
        await PasswordResetTokenRepository.create(
            user.id,
            otp,
            expiresAt
        );
        await MailService.sendResetPasswordOtp(
            user.email,
            otp
        );
        return {
            email: user.email
        };
    }
    public async verifyResetOtp(
        email: string,
        otp: string
    ) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        const passwordResetToken =
            await PasswordResetTokenRepository.findValidToken(
                user.id,
                otp
            );

        if (!passwordResetToken) {
            throw new ApiError(
                400,
                "Invalid or expired OTP"
            );
        }
        return true;
    }
    public async resetPassword(
        email: string,
        otp: string,
        newPassword: string,
        confirmPassword: string
    ) {
        if (newPassword !== confirmPassword) {
            throw new ApiError(
                400,
                "New password and confirm password do not match"
            );
        }
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        const passwordResetToken =
            await PasswordResetTokenRepository.findValidToken(
                user.id,
                otp
            );
        if (!passwordResetToken) {
            throw new ApiError(
                400,
                "Invalid or expired OTP"
            );
        }
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );
        await UserRepository.update(user.id, {
            password: hashedPassword
        });
        await PasswordResetTokenRepository.deleteByUserId(
            user.id
        );
    }
}

export default new AuthService();