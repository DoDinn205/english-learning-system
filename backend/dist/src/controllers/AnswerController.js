"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const AnswerService_1 = __importDefault(require("../services/AnswerService"));
class AnswerController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const answers = await AnswerService_1.default.findAll();
        return ApiResponse_1.default.success(res, answers, "Get Answers successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Answer id");
        }
        const answer = await AnswerService_1.default.findById(id);
        return ApiResponse_1.default.success(res, answer, "Get Answer successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const answer = await AnswerService_1.default.create(data);
        return ApiResponse_1.default.success(res, answer, "Create Answer successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Answer id");
        }
        const data = req.body;
        const answer = await AnswerService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, answer, "Update Answer successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Answer id");
        }
        await AnswerService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Answer successfully");
    });
}
exports.default = new AnswerController();
