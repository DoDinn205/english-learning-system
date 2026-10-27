"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const UserLessonProgressService_1 = __importDefault(require("../services/UserLessonProgressService"));
class UserLessonProgressController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const progresses = await UserLessonProgressService_1.default.findAll();
        return ApiResponse_1.default.success(res, progresses, "Get all lesson progress successfully");
    });
    start = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const lessonId = req.params.lessonId;
        if (Array.isArray(lessonId)) {
            throw new ApiError_1.default(400, "Invalid lesson id");
        }
        const progress = await UserLessonProgressService_1.default.start(req.user.userId, lessonId);
        return ApiResponse_1.default.success(res, progress, "Start lesson successfully");
    });
    complete = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const lessonId = req.params.lessonId;
        if (Array.isArray(lessonId)) {
            throw new ApiError_1.default(400, "Invalid lesson id");
        }
        const progress = await UserLessonProgressService_1.default.complete(req.user.userId, lessonId);
        return ApiResponse_1.default.success(res, progress, "Complete lesson successfully");
    });
    getMyProgress = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const progresses = await UserLessonProgressService_1.default.getMyProgress(req.user.userId);
        return ApiResponse_1.default.success(res, progresses, "Get lesson progress successfully");
    });
}
exports.default = new UserLessonProgressController();
