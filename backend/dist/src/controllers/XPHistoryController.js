"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const XPHistoryService_1 = __importDefault(require("../services/XPHistoryService"));
class XPHistoryController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const xpHistories = await XPHistoryService_1.default.getAll();
        return ApiResponse_1.default.success(res, xpHistories, "Get all XP histories successfully");
    });
    getMyXPHistory = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const xpHistories = await XPHistoryService_1.default.getMyXPHistory(req.user.userId);
        return ApiResponse_1.default.success(res, xpHistories, "Get XP history successfully");
    });
}
exports.default = new XPHistoryController();
