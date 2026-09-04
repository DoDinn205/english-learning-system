import { Request, Response } from "express";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";
import StudentDashboardService from "../services/StudentDashboardService";

class StudentDashboardController {
    public getDashboard = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const dashboard =
                await StudentDashboardService.getDashboard(
                    req.user.userId
                );
            return ApiResponse.success(
                res,
                dashboard,
                "Get student dashboard successfully"
            );
        }
    );
}


export default new StudentDashboardController();