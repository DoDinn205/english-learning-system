import { Request, Response } from "express";
import { CreateQuizDto, UpdateQuizDto } from "../dtos/QuizDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import QuizService from "../services/QuizService";

class QuizController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const quizzes = await QuizService.findAll();
            return ApiResponse.success(
                res,
                quizzes,
                "Get Quizzes successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            const quiz = await QuizService.findById(id);
            return ApiResponse.success(
                res,
                quiz,
                "Get Quiz successfully"
            );
        }
    );
    public getDetailById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            const quiz = await QuizService.findDetailById(id);
            return ApiResponse.success(
                res,
                quiz,
                "Get Quiz detail successfully"
            );
        }
    )
    public getStudentDetailById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            const quiz = await QuizService.findStudentDetailById(id);
            return ApiResponse.success(
                res,
                quiz,
                "Get Student Quiz detail successfully"
            );
        }
    )
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateQuizDto = req.body;
            const quiz = await QuizService.create(data);
            return ApiResponse.success(
                res,
                quiz,
                "Create Quiz successfully",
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
                    "Invalid Quiz id"
                );
            }
            const data: UpdateQuizDto = req.body;
            const quiz = await QuizService.update(id, data);
            return ApiResponse.success(
                res,
                quiz,
                "Update Quiz successfully"
            );
        }
    );
    public publish = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            const quiz = await QuizService.publish(id);
            return ApiResponse.success(
                res,
                quiz,
                "Publish Quiz successfully"
            );
        }
    );
    public unpublish = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            const quiz = await QuizService.unpublish(id);
            return ApiResponse.success(
                res,
                quiz,
                "Unpublish Quiz successfully"
            );
        }
    )
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz id"
                );
            }
            await QuizService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Quiz successfully"
            );
        }
    );
}

export default new QuizController();