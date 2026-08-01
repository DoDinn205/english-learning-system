import { Response } from "express";

class ApiResponse {
    public static success<T>(
        res: Response,
        data: T,
        message: string = "Success",
        statusCode: number = 200
    ): Response {
        return res.status(statusCode).json({
            success: true,
            message,
            data
        });
    }
    public static error(
        res: Response,
        message: string = "Internal Server Error",
        statusCode: number = 500
    ): Response {
        return res.status(statusCode).json({
            succes: false,
            message
        });
    }
}

export default ApiResponse;