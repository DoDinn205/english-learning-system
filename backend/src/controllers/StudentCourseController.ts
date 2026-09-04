import { Request, Response } from "express";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";
import StudentCourseService from "../services/StudentCourseService";

class StudentCourseController {
    public getMyCourses = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const courses =
                await StudentCourseService.findCoursesByStudentId(
                    req.user.userId
                );
            return ApiResponse.success(
                res,
                courses,
                "Get student courses successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Course id"
                );
            }
            const course =
                await StudentCourseService.findCourseByIdAndStudentId(
                    id,
                    req.user.userId
                );
            return ApiResponse.success(
                res,
                course,
                "Get student course successfully"
            );
        }
    );
}
export default new StudentCourseController();