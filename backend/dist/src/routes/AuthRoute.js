"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const AuthValidation_1 = require("../validations/AuthValidation");
const AuthenticateMiddleware_1 = __importDefault(require("../middlewares/AuthenticateMiddleware"));
const AuthorizeMiddleware_1 = __importDefault(require("../middlewares/AuthorizeMiddleware"));
const AuthController_1 = __importDefault(require("../controllers/AuthController"));
const authRouter = (0, express_1.Router)();
authRouter.post("/register", (0, ValidationMiddleware_1.default)(AuthValidation_1.registerSchema), AuthController_1.default.register);
authRouter.post("/login", (0, ValidationMiddleware_1.default)(AuthValidation_1.loginSchema), AuthController_1.default.login);
authRouter.put("/change-password", AuthenticateMiddleware_1.default, (0, AuthorizeMiddleware_1.default)("STUDENT", "LECTURER", "ADMIN"), AuthController_1.default.changePassword);
authRouter.post("/forgot-password", (0, ValidationMiddleware_1.default)(AuthValidation_1.forgotPasswordSchema), AuthController_1.default.forgotPassword);
authRouter.post("/verify-reset-otp", (0, ValidationMiddleware_1.default)(AuthValidation_1.verifyResetOtpSchema), AuthController_1.default.verifyResetOtp);
authRouter.post("/reset-password", (0, ValidationMiddleware_1.default)(AuthValidation_1.resetPasswordSchema), AuthController_1.default.resetPassword);
exports.default = authRouter;
