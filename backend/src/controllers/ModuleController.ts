import { Request, Response } from "express";
import { CreateModuleDto, UpdateModuleDto } from "../dtos/ModuleDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import ModuleService from "../services/ModuleService";

class ModuleController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const modules = await ModuleService.findAll();
            return ApiResponse.success(
                res,
                modules,
                "Get Modules successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Module id"
                );
            }
            const module = await ModuleService.findById(id);
            return ApiResponse.success(
                res,
                module,
                "Get Module successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateModuleDto = req.body;
            const module = await ModuleService.create(data);
            return ApiResponse.success(
                res,
                module,
                "Create Module successfully",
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
                    "Invalid Module id"
                );
            }
            const data: UpdateModuleDto = req.body;
            const module = await ModuleService.update(id, data);
            return ApiResponse.success(
                res,
                module,
                "Update Module successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Module id"
                );
            }
            await ModuleService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Module successfully"
            );
        }
    );
}

export default new ModuleController();