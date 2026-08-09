import { NextFunction, Request, Response } from "express";
import ApiError from "../common/ApiError";

const ErrorMiddleware = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
): Response => {
    if (error instanceof ApiError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            errors: error.errors
        });
    }

    console.error(error);

    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

export default ErrorMiddleware;