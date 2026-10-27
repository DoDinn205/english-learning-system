"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const QuizService_1 = __importDefault(require("../services/QuizService"));
class QuizController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const quizzes = await QuizService_1.default.findAll();
        return ApiResponse_1.default.success(res, quizzes, "Get Quizzes successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const quiz = await QuizService_1.default.findById(id);
        return ApiResponse_1.default.success(res, quiz, "Get Quiz successfully");
    });
    getDetailById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const quiz = await QuizService_1.default.findDetailById(id);
        return ApiResponse_1.default.success(res, quiz, "Get Quiz detail successfully");
    });
    getStudentDetailById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const quiz = await QuizService_1.default.findStudentDetailById(id);
        return ApiResponse_1.default.success(res, quiz, "Get Student Quiz detail successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const quiz = await QuizService_1.default.create(data);
        return ApiResponse_1.default.success(res, quiz, "Create Quiz successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const data = req.body;
        const quiz = await QuizService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, quiz, "Update Quiz successfully");
    });
    publish = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const quiz = await QuizService_1.default.publish(id);
        return ApiResponse_1.default.success(res, quiz, "Publish Quiz successfully");
    });
    unpublish = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        const quiz = await QuizService_1.default.unpublish(id);
        return ApiResponse_1.default.success(res, quiz, "Unpublish Quiz successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Quiz id");
        }
        await QuizService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Quiz successfully");
    });
}
exports.default = new QuizController();
