import { NextFunction, Request, Response } from "express";
import { RegisterDto, LoginDto } from "../dtos/AuthDto";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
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
}

export default new AuthController();