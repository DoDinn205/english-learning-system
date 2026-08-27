import { NextFunction, Request, Response } from "express";
import ApiError from "../common/ApiError";

const Authorize = (...roles: string[]) => {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        if (!req.user) {
            throw new ApiError(
                401,
                "Unauthorized"
            );
        }
        if (!roles.includes(req.user.role)) {
            throw new ApiError(
                403,
                "Forbidden"
            );
        }
        next();
    };
};

export default Authorize;