import { Request, Response } from "express";
import { CreateRankDto, UpdateRankDto } from "../dtos/RankDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import RankService from "../services/RankService";

class RankController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const ranks = await RankService.findAll();
            return ApiResponse.success(
                res,
                ranks,
                "Get Ranks successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Rank id"
                );
            }

            const rank = await RankService.findById(id);
            return ApiResponse.success(
                res,
                rank,
                "Get Rank successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateRankDto = req.body;
            const rank = await RankService.create(data);
            return ApiResponse.success(
                res,
                rank,
                "Create Rank successfully",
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
                    "Invalid Rank id"
                );
            }
            const data: UpdateRankDto = req.body;
            const rank = await RankService.update(id, data);
            return ApiResponse.success(
                res,
                rank,
                "Update Rank successfully",

            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Rank id"
                );
            }
            await RankService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Rank successfully",
            );
        }
    );
}

export default new RankController();