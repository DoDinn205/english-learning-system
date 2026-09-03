import { Request, Response } from "express";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import EnrollmentService from "../services/EnrollmentService";

class EnrollmentController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const enrollments = await EnrollmentService.findAll();
            return ApiResponse.success(
                res,
                enrollments,
                "Get Enrollments successfully"
            );
        }
    )
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const { userId, courseId } = req.body;
            const enrollment = await EnrollmentService.create(userId, courseId);
            return ApiResponse.success(
                res,
                enrollment,
                "Create Enrollment successfully",
                201
            );
        }
    );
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
    public deleteById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid enrollment id"
                );
            }
            await EnrollmentService.deleteById(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Enrollment successfully"
            );
        }
    );
}

export default new EnrollmentController();