import { Request, Response, NextFunction } from "express";
import Jwt from "../utils/Jwt";
import ApiError from "../common/ApiError";

const Authenticate = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authorization = req.headers.authorization;
    if (!authorization) {
        throw new ApiError(
            401,
            "Authorization token is required"
        );
    }
    if (!authorization.startsWith("Bearer ")) {
        throw new ApiError(
            401,
            "Invalid authorization format"
        );
    }
    const token = authorization.split(" ")[1];
    try {
        const payload = Jwt.verifyAccessToken(token);
        req.user = payload;
        next();
    } catch (error) {
        throw new ApiError(
            401,
            "Invalid or expired token"
        );
    }
};

export default Authenticate;