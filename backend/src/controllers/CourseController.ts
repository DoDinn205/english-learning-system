import { Request, Response } from "express";
import { CreateCourseDto, UpdateCourseDto } from "../dtos/CourseDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import CourseService from "../services/CourseService";

class CourseController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const courses = await CourseService.findAll();
            return ApiResponse.success(
                res,
                courses,
                "Get Courses successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Course id"
                );
            }
            const course = await CourseService.findPublishedById(id);
            return ApiResponse.success(
                res,
                course,
                "Get Course successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const data: CreateCourseDto = req.body;
            const course = await CourseService.create({
                ...data,
                createdBy: req.user.userId
            });
            return ApiResponse.success(
                res,
                course,
                "Create Course successfully",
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
                    "Invalid Course id"
                );
            }
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const data: UpdateCourseDto = req.body;
            const course = await CourseService.update(id, data, req.user);
            return ApiResponse.success(
                res,
                course,
                "Update Course successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Course id"
                );
            }
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            await CourseService.delete(id, req.user);
            return ApiResponse.success(
                res,
                null,
                "Delete Course successfully"
            );
        }
    );
}

export default new CourseController();