import { Request, Response } from "express";
import { CreateAnswerDto, UpdateAnswerDto } from "../dtos/AnswerDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import AnswerService from "../services/AnswerService";

class AnswerController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const answers = await AnswerService.findAll();
            return ApiResponse.success(
                res,
                answers,
                "Get Answers successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Answer id"
                );
            }
            const answer = await AnswerService.findById(id);
            return ApiResponse.success(
                res,
                answer,
                "Get Answer successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateAnswerDto = req.body;
            const answer = await AnswerService.create(data);
            return ApiResponse.success(
                res,
                answer,
                "Create Answer successfully",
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
                    "Invalid Answer id"
                );
            }
            const data: UpdateAnswerDto = req.body;
            const answer = await AnswerService.update(id, data);
            return ApiResponse.success(
                res,
                answer,
                "Update Answer successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Answer id"
                );
            }
            await AnswerService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Answer successfully"
            );
        }
    );
}

export default new AnswerController();