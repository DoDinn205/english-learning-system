import { Request, Response } from "express";
import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import DashboardService from "../services/AdminDashboardService";

class AdminDashboardController {
    public getDashboard = AsyncHandler(
        async (req: Request, res: Response) => {
            const dashboard =
                await DashboardService.getDashboard();
            return ApiResponse.success(
                res,
                dashboard,
                "Get dashboard successfully"
            );
        }
    );
}

export default new AdminDashboardController();