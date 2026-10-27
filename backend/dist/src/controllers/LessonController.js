"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const LessonService_1 = __importDefault(require("../services/LessonService"));
class LessonController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const lessons = await LessonService_1.default.findAll();
        return ApiResponse_1.default.success(res, lessons, "Get Lessons successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Lesson id");
        }
        const lesson = await LessonService_1.default.findById(id);
        return ApiResponse_1.default.success(res, lesson, "Get Lesson successfully");
    });
    getStudentLessonById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Lesson id");
        }
        const lesson = await LessonService_1.default.findPublishedById(id);
        return ApiResponse_1.default.success(res, lesson, "Get Lesson successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const lesson = await LessonService_1.default.create(data);
        return ApiResponse_1.default.success(res, lesson, "Create Lesson successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Lesson id");
        }
        const data = req.body;
        const lesson = await LessonService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, lesson, "Update Lesson successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Lesson id");
        }
        await LessonService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Lesson successfully");
    });
}
exports.default = new LessonController();
