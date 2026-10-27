"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiError_1 = __importDefault(require("../common/ApiError"));
const Authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        if (!roles.includes(req.user.role)) {
            throw new ApiError_1.default(403, "Forbidden");
        }
        next();
    };
};
exports.default = Authorize;
