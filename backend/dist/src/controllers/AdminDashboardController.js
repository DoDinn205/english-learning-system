"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const AdminDashboardService_1 = __importDefault(require("../services/AdminDashboardService"));
class AdminDashboardController {
    getDashboard = (0, AsyncHandler_1.default)(async (req, res) => {
        const dashboard = await AdminDashboardService_1.default.getDashboard();
        return ApiResponse_1.default.success(res, dashboard, "Get dashboard successfully");
    });
}
exports.default = new AdminDashboardController();
