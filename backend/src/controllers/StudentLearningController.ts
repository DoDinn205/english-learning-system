import { Request, Response } from "express";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";
import StudentLearningService from "../services/StudentLearningService";

class StudentLearningController {
    public getCourseLearning = AsyncHandler(
        async (req: Request, res: Response) => {
            const courseId = req.params.courseId;
            if (Array.isArray(courseId)) {
                throw new ApiError(
                    400,
                    "Invalid Course id"
                );
            }
            const userId = req.user?.userId;
            if (!userId) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const learningData =
                await StudentLearningService.getCourseLearning(
                    userId,
                    courseId
                );
            return ApiResponse.success(
                res,
                learningData,
                "Get course learning successfully"
            );
        }
    );
}

export default new StudentLearningController();