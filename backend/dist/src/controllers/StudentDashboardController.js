"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const StudentDashboardService_1 = __importDefault(require("../services/StudentDashboardService"));
class StudentDashboardController {
    getDashboard = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const dashboard = await StudentDashboardService_1.default.getDashboard(req.user.userId);
        return ApiResponse_1.default.success(res, dashboard, "Get student dashboard successfully");
    });
}
exports.default = new StudentDashboardController();
