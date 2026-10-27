"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Jwt_1 = __importDefault(require("../utils/Jwt"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const Authenticate = (req, res, next) => {
    const authorization = req.headers.authorization;
    if (!authorization) {
        throw new ApiError_1.default(401, "Authorization token is required");
    }
    if (!authorization.startsWith("Bearer ")) {
        throw new ApiError_1.default(401, "Invalid authorization format");
    }
    const token = authorization.split(" ")[1];
    try {
        const payload = Jwt_1.default.verifyAccessToken(token);
        req.user = payload;
        next();
    }
    catch (error) {
        throw new ApiError_1.default(401, "Invalid or expired token");
    }
};
exports.default = Authenticate;
