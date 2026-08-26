import { Request, Response } from "express";
import { CreateQuestionDto, UpdateQuestionDto } from "../dtos/QuestionDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import QuestionService from "../services/QuestionService";

class QuestionController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const questions = await QuestionService.findAll();
            return ApiResponse.success(
                res,
                questions,
                "Get Questions successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Question id"
                );
            }
            const question = await QuestionService.findById(id);
            return ApiResponse.success(
                res,
                question,
                "Get Question successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateQuestionDto = req.body;
            const question = await QuestionService.create(data);
            return ApiResponse.success(
                res,
                question,
                "Create Question successfully",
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
                    "Invalid Question id"
                );
            }
            const data: UpdateQuestionDto = req.body;
            const question = await QuestionService.update(id, data);
            return ApiResponse.success(
                res,
                question,
                "Update Question successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Question id"
                );
            }
            await QuestionService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Question successfully"
            );
        }
    );
}

export default new QuestionController();
