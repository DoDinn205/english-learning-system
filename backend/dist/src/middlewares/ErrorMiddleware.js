"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ApiError_1 = __importDefault(require("../common/ApiError"));
const ErrorMiddleware = (error, req, res, next) => {
    if (error instanceof ApiError_1.default) {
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
exports.default = ErrorMiddleware;
