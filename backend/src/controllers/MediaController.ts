import { Request, Response } from "express";
import { CreateMediaDto, UpdateMediaDto } from "../dtos/MediaDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import MediaService from "../services/MediaService";

class MediaController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const mediaList = await MediaService.findAll();
            return ApiResponse.success(
                res,
                mediaList,
                "Get Media list successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Media id"
                );
            }
            const media = await MediaService.findById(id);
            return ApiResponse.success(
                res,
                media,
                "Get Media successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateMediaDto = req.body;
            const media = await MediaService.create(data);
            return ApiResponse.success(
                res,
                media,
                "Create Media successfully",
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
                    "Invalid Media id"
                );
            }
            const data: UpdateMediaDto = req.body;
            const media = await MediaService.update(id, data);
            return ApiResponse.success(
                res,
                media,
                "Update Media successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Media id"
                );
            }
            await MediaService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Media successfully"
            );
        }
    );
    public upload = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.file) {
                throw new ApiError(
                    400,
                    "Image file is required"
                );
            }

            const media = await MediaService.upload(
                req.file
            );

            return ApiResponse.success(
                res,
                media,
                "Image uploaded successfully"
            );
        }
    );
}

export default new MediaController();