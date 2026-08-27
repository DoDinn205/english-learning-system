import { Request, Response } from "express";
import { StartQuizAttemptDto, SubmitQuizAttemptDto } from "../dtos/QuizAttemptDto";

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
    public submit = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const userId = req.user.userId;
            const attemptId = req.params.id;
            if (Array.isArray(attemptId)) {
                throw new ApiError(
                    400,
                    "Invalid Quiz Attempt id"
                );
            }
            const data: SubmitQuizAttemptDto = req.body;
            const result = await QuizAttemptService.submit(
                userId,
                attemptId,
                data
            );
            return ApiResponse.success(
                res,
                result,
                "Submit Quiz successfully"
            );
        }
    );
}

export default new QuizAttemptController();