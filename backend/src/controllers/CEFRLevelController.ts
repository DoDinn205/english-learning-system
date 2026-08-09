import { Request, Response } from "express";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import CEFRLevelService from "../services/CEFRLevelService";

class CEFRLevelController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const levels = await CEFRLevelService.findAll();
            return ApiResponse.success(
                res,
                levels,
                "Get CEFR Levels successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid CEFR Level id"
                );
            }

            const level = await CEFRLevelService.findById(id);
            return ApiResponse.success(
                res,
                level,
                "Get CEFR Level successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const {
                code,
                name,
                description
            } = req.body;
            const level = await CEFRLevelService.create({
                code,
                name,
                description
            });
            return ApiResponse.success(
                res,
                level,
                "Create CEFR Level successfully",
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
                    "Invalid CEFR Level id"
                );
            }
            const {
                code,
                name,
                description
            } = req.body;
            const level = await CEFRLevelService.update(id, {
                code,
                name,
                description
            });
            return ApiResponse.success(
                res,
                level,
                "Update CEFR Level successfully",
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid CEFR Level id"
                );
            }
            await CEFRLevelService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete CEFR Level successfully",
            );
        }
    )
}

export default new CEFRLevelController();