import { Request, Response } from "express";
import HealthService from "../services/HealthService";

class HealthController {
    public async check(req: Request, res: Response): Promise<void> {
        const result = await HealthService.check();
        res.status(200).json(result);
    }
}

export default new HealthController();