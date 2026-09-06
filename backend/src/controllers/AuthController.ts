import { Request, Response } from "express";
import { RegisterDto, LoginDto, ChangePasswordDto, ForgotPasswordDto, VerifyResetOtpDto, ResetPasswordDto } from "../dtos/AuthDto";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";
import AuthService from "../services/AuthService";

class AuthController {
    public register = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: RegisterDto = req.body;
            const user = await AuthService.register(
                data.fullName,
                data.email,
                data.password
            );
            return ApiResponse.success(
                res,
                user,
                "Register successfully",
                201
            );
        }
    );
    public login = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: LoginDto = req.body;
            const result = await AuthService.login(
                data.email,
                data.password
            );
            return ApiResponse.success(
                res,
                result,
                "Login successfully"
            );
        }
    );
    public changePassword = AsyncHandler(
        async (req: Request, res: Response) => {
            const userId = req.user?.userId;
            if (!userId) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const data: ChangePasswordDto = req.body;
            await AuthService.changePassword(
                userId,
                data.currentPassword,
                data.newPassword,
                data.confirmPassword
            );
            return ApiResponse.success(
                res,
                null,
                "Password changed successfully"
            );
        }
    );
    public forgotPassword = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: ForgotPasswordDto = req.body;
            const result = await AuthService.forgotPassword(
                data.email
            );
            return ApiResponse.success(
                res,
                result,
                "OTP sent successfully"
            );
        }
    );
    public verifyResetOtp = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: VerifyResetOtpDto = req.body;
            await AuthService.verifyResetOtp(
                data.email,
                data.otp
            );
            return ApiResponse.success(
                res,
                null,
                "OTP verified successfully"
            );
        }
    );
    public resetPassword = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: ResetPasswordDto = req.body;
            await AuthService.resetPassword(
                data.email,
                data.otp,
                data.newPassword,
                data.confirmPassword
            );
            return ApiResponse.success(
                res,
                null,
                "Password reset successfully"
            );
        }
    );
}

export default new AuthController();