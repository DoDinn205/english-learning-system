"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ApiResponse {
    static success(res, data, message = "Success", statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            message,
            data
        });
    }
    static error(res, message = "Internal Server Error", statusCode = 500) {
        return res.status(statusCode).json({
            succes: false,
            message
        });
    }
}
exports.default = ApiResponse;
