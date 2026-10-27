"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const QuestionService_1 = __importDefault(require("../services/QuestionService"));
class QuestionController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const questions = await QuestionService_1.default.findAll();
        return ApiResponse_1.default.success(res, questions, "Get Questions successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Question id");
        }
        const question = await QuestionService_1.default.findById(id);
        return ApiResponse_1.default.success(res, question, "Get Question successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const question = await QuestionService_1.default.create(data);
        return ApiResponse_1.default.success(res, question, "Create Question successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Question id");
        }
        const data = req.body;
        const question = await QuestionService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, question, "Update Question successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Question id");
        }
        await QuestionService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Question successfully");
    });
}
exports.default = new QuestionController();
