"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const CourseService_1 = __importDefault(require("../services/CourseService"));
class CourseController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const courses = await CourseService_1.default.findAll();
        return ApiResponse_1.default.success(res, courses, "Get Courses successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Course id");
        }
        const course = await CourseService_1.default.findPublishedById(id);
        return ApiResponse_1.default.success(res, course, "Get Course successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const data = req.body;
        const course = await CourseService_1.default.create({
            ...data,
            createdBy: req.user.userId
        });
        return ApiResponse_1.default.success(res, course, "Create Course successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Course id");
        }
        const data = req.body;
        const course = await CourseService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, course, "Update Course successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Course id");
        }
        await CourseService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Course successfully");
    });
}
exports.default = new CourseController();
