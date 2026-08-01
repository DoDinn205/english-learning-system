import { Request, Response } from "express";
import ApiResponse from "../common/ApiResponse";
import AsyncHandler from "../utils/AsyncHandler";
import HealthService from "../services/HealthService";

class HealthController {
    public check = AsyncHandler(
        async (req: Request, res: Response) => {
            const result = await HealthService.check();
            ApiResponse.success(
                res,
                result,
                "Health check successfully"
            );
        }
    );
}

export default new HealthController();