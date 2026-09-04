import { Request, Response } from "express";
import { CreateLessonDto, UpdateLessonDto } from "../dtos/LessonDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import LessonService from "../services/LessonService";

class LessonController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const lessons = await LessonService.findAll();
            return ApiResponse.success(
                res,
                lessons,
                "Get Lessons successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Lesson id"
                );
            }
            const lesson = await LessonService.findById(id);
            return ApiResponse.success(
                res,
                lesson,
                "Get Lesson successfully"
            );
        }
    );
    public getStudentLessonById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Lesson id"
                );
            }
            const lesson = await LessonService.findPublishedById(id);
            return ApiResponse.success(
                res,
                lesson,
                "Get Lesson successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateLessonDto = req.body;
            const lesson = await LessonService.create(data);
            return ApiResponse.success(
                res,
                lesson,
                "Create Lesson successfully",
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
                    "Invalid Lesson id"
                );
            }
            const data: UpdateLessonDto = req.body;
            const lesson = await LessonService.update(id, data);
            return ApiResponse.success(
                res,
                lesson,
                "Update Lesson successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Lesson id"
                );
            }
            await LessonService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Lesson successfully"
            );
        }
    );
}

export default new LessonController();