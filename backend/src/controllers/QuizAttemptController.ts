import { Request, Response } from "express";
import { StartQuizAttemptDto } from "../dtos/QuizAttemptDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import QuizAttemptService from "../services/QuizAttemptService";

class QuizAttemptController {
    public start = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const data: StartQuizAttemptDto = req.body;
            const attempt = await QuizAttemptService.start(
                req.user.userId,
                data.quizId
            );
            return ApiResponse.success(
                res,
                attempt,
                "Start Quiz Attempt successfully",
                201
            );
        }
    );
}

export default new QuizAttemptController();