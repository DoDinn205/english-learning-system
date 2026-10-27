"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const QuizAttemptService_1 = __importDefault(require("../services/QuizAttemptService"));
class QuizAttemptController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const attempts = await QuizAttemptService_1.default.findAll();
        return ApiResponse_1.default.success(res, attempts, "Get all Quiz Attempts successfully");
    });
    start = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const data = req.body;
        const attempt = await QuizAttemptService_1.default.start(req.user.userId, data.quizId);
        return ApiResponse_1.default.success(res, attempt, "Start Quiz Attempt successfully", 201);
    });
    submit = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const userId = req.user.userId;
        const attemptId = req.params.id;
        if (Array.isArray(attemptId)) {
            throw new ApiError_1.default(400, "Invalid Quiz Attempt id");
        }
        const data = req.body;
        const result = await QuizAttemptService_1.default.submit(userId, attemptId, data);
        return ApiResponse_1.default.success(res, result, "Submit Quiz successfully");
    });
    getResult = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const attemptId = req.params.id;
        if (Array.isArray(attemptId)) {
            throw new ApiError_1.default(400, "Invalid Quiz Attempt id");
        }
        const result = await QuizAttemptService_1.default.getResult(req.user.userId, attemptId);
        return ApiResponse_1.default.success(res, result, "Get Quiz Attempt result successfully");
    });
    getDetail = (0, AsyncHandler_1.default)(async (req, res) => {
        const attemptId = req.params.id;
        if (Array.isArray(attemptId)) {
            throw new ApiError_1.default(400, "Invalid Quiz Attempt id");
        }
        const result = await QuizAttemptService_1.default.getDetail(attemptId);
        return ApiResponse_1.default.success(res, result, "Get Quiz Attempt detail successfully");
    });
    getHistory = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const attempts = await QuizAttemptService_1.default.getHistory(req.user.userId);
        return ApiResponse_1.default.success(res, attempts, "Get Quiz Attempt history successfully");
    });
}
exports.default = new QuizAttemptController();
