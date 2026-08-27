import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { registerSchema, loginSchema } from "../validations/AuthValidation";

import AuthController from "../controllers/AuthController";

const authRouter = Router();
authRouter.post("/register", validate(registerSchema), AuthController.register);
authRouter.post("/login", validate(loginSchema), AuthController.login);

export default authRouter;