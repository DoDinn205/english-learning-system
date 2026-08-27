import { Request, Response } from "express";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import EnrollmentService from "../services/EnrollmentService";

class EnrollmentController {
    public enroll = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const courseId = req.params.courseId;
            if (Array.isArray(courseId)) {
                throw new ApiError(
                    400,
                    "Invalid course id"
                );
            }
            const enrollment = await EnrollmentService.enroll(
                req.user.userId,
                courseId
            );
            return ApiResponse.success(
                res,
                enrollment,
                "Enroll course successfully",
                201
            );
        }
    );
    public getMyEnrollments = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const enrollments = await EnrollmentService.getMyEnrollments(req.user.userId);
            return ApiResponse.success(
                res,
                enrollments,
                "Get enrollments successfully"
            );
        }
    );
    public unenroll = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const courseId = req.params.courseId;
            if (Array.isArray(courseId)) {
                throw new ApiError(
                    400,
                    "Invalid course id"
                );
            }
            const enrollment = await EnrollmentService.unenroll(
                req.user.userId,
                courseId
            );
            return ApiResponse.success(
                res,
                enrollment,
                "Unenroll course successfully"
            );
        }
    );
}

export default new EnrollmentController();