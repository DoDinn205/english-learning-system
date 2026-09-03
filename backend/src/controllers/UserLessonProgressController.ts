import { Request, Response } from "express";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import UserLessonProgressService from "../services/UserLessonProgressService";

class UserLessonProgressController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const progresses =
                await UserLessonProgressService.findAll();
            return ApiResponse.success(
                res,
                progresses,
                "Get all lesson progress successfully"
            );
        }
    );
    public start = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const lessonId = req.params.lessonId;
            if (Array.isArray(lessonId)) {
                throw new ApiError(
                    400,
                    "Invalid lesson id"
                );
            }
            const progress = await UserLessonProgressService.start(
                req.user.userId,
                lessonId
            );
            return ApiResponse.success(
                res,
                progress,
                "Start lesson successfully"
            );
        }
    );
    public complete = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const lessonId = req.params.lessonId;
            if (Array.isArray(lessonId)) {
                throw new ApiError(
                    400,
                    "Invalid lesson id"
                );
            }
            const progress = await UserLessonProgressService.complete(
                req.user.userId,
                lessonId
            );
            return ApiResponse.success(
                res,
                progress,
                "Complete lesson successfully"
            );
        }
    );
    public getMyProgress = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const progresses = await UserLessonProgressService.getMyProgress(req.user.userId);
            return ApiResponse.success(
                res,
                progresses,
                "Get lesson progress successfully"
            );
        }
    );
}

export default new UserLessonProgressController();