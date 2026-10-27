"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const AuthService_1 = __importDefault(require("../services/AuthService"));
class AuthController {
    register = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const user = await AuthService_1.default.register(data.fullName, data.email, data.password);
        return ApiResponse_1.default.success(res, user, "Register successfully", 201);
    });
    login = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const result = await AuthService_1.default.login(data.email, data.password);
        return ApiResponse_1.default.success(res, result, "Login successfully");
    });
    changePassword = (0, AsyncHandler_1.default)(async (req, res) => {
        const userId = req.user?.userId;
        if (!userId) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const data = req.body;
        await AuthService_1.default.changePassword(userId, data.currentPassword, data.newPassword, data.confirmPassword);
        return ApiResponse_1.default.success(res, null, "Password changed successfully");
    });
    forgotPassword = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const result = await AuthService_1.default.forgotPassword(data.email);
        return ApiResponse_1.default.success(res, result, "OTP sent successfully");
    });
    verifyResetOtp = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        await AuthService_1.default.verifyResetOtp(data.email, data.otp);
        return ApiResponse_1.default.success(res, null, "OTP verified successfully");
    });
    resetPassword = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        await AuthService_1.default.resetPassword(data.email, data.otp, data.newPassword, data.confirmPassword);
        return ApiResponse_1.default.success(res, null, "Password reset successfully");
    });
}
exports.default = new AuthController();
