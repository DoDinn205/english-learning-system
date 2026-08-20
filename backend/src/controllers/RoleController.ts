import { Request, Response } from "express";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/RoleDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import RoleService from "../services/RoleService";

class RoleController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const roles = await RoleService.findAll();
            return ApiResponse.success(
                res,
                roles,
                "Get Roles successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Role id"
                );
            }
            const role = await RoleService.findById(id);
            return ApiResponse.success(
                res,
                role,
                "Get Roles successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateRoleDto = req.body;
            const role = await RoleService.create(data);
            return ApiResponse.success(
                res,
                role,
                "Create Role successfully",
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
                    "Invalid Role id"
                );
            }
            const data: UpdateRoleDto = req.body;
            const role = await RoleService.update(id, data);
            return ApiResponse.success(
                res,
                role,
                "Update Role successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Role id"
                );
            }
            await RoleService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Role successfully"
            );
        }
    );
}

export default new RoleController();