import { Request, Response } from "express";
import { CreateUserDto, UpdateUserDto } from "../dtos/UserDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import UserService from "../services/UserService";

class UserController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const users = await UserService.findAll();
            return ApiResponse.success(
                res,
                users,
                "Get Users successfully"
            );
        }
    );
    public getMyProfile = AsyncHandler(
        async (req: Request, res: Response) => {
            const userId = req.user?.userId;
            if (!userId) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const user = await UserService.findById(userId);
            return ApiResponse.success(
                res,
                user,
                "Get profile successfully"
            );
        }
    );
    public updateMyProfile = AsyncHandler(
        async (req: Request, res: Response) => {
            const userId = req.user?.userId;
            if (!userId) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const data: UpdateUserDto = req.body;
            const user = await UserService.update(userId, {
                fullName: data.fullName,
                avatarMediaId: data.avatarMediaId
            });
            return ApiResponse.success(
                res,
                user,
                "Update profile successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid User id"
                );
            }
            const user = await UserService.findById(id);
            return ApiResponse.success(
                res,
                user,
                "Get User successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateUserDto = req.body;
            const user = await UserService.create(data);
            return ApiResponse.success(
                res,
                user,
                "Create User successfully",
                201
            );
        }
    );
    public update = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid User id"
                );
            }
            const data: UpdateUserDto = req.body;
            const user = await UserService.update(id, data);
            return ApiResponse.success(
                res,
                user,
                "Update User successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid User id"
                );
            }
            await UserService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete User successfully"
            );
        }
    );
}

export default new UserController();