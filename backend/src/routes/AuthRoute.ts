import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { registerSchema, loginSchema, forgotPasswordSchema, verifyResetOtpSchema, resetPasswordSchema } from "../validations/AuthValidation";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";

import AuthController from "../controllers/AuthController";

const authRouter = Router();
authRouter.post("/register", validate(registerSchema), AuthController.register);
authRouter.post("/login", validate(loginSchema), AuthController.login);
authRouter.put("/change-password", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), AuthController.changePassword);
authRouter.post("/forgot-password",  validate(forgotPasswordSchema), AuthController.forgotPassword);
authRouter.post("/verify-reset-otp", validate(verifyResetOtpSchema), AuthController.verifyResetOtp);
authRouter.post("/reset-password",  validate(resetPasswordSchema), AuthController.resetPassword);

export default authRouter;