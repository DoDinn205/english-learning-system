import { Request, Response } from "express";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import XPHistoryService from "../services/XPHistoryService";

class XPHistoryController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const xpHistories = await XPHistoryService.getAll();
            return ApiResponse.success(
                res,
                xpHistories,
                "Get all XP histories successfully"
            );
        }
    );
    public getMyXPHistory = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const xpHistories = await XPHistoryService.getMyXPHistory(
                req.user.userId
            );
            return ApiResponse.success(
                res,
                xpHistories,
                "Get XP history successfully"
            );
        }
    );
}

export default new XPHistoryController();