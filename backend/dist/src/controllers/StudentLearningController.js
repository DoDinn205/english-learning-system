"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const StudentLearningService_1 = __importDefault(require("../services/StudentLearningService"));
class StudentLearningController {
    getCourseLearning = (0, AsyncHandler_1.default)(async (req, res) => {
        const courseId = req.params.courseId;
        if (Array.isArray(courseId)) {
            throw new ApiError_1.default(400, "Invalid Course id");
        }
        const userId = req.user?.userId;
        if (!userId) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const learningData = await StudentLearningService_1.default.getCourseLearning(userId, courseId);
        return ApiResponse_1.default.success(res, learningData, "Get course learning successfully");
    });
}
exports.default = new StudentLearningController();
