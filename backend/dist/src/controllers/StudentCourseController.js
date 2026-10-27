"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const StudentCourseService_1 = __importDefault(require("../services/StudentCourseService"));
class StudentCourseController {
    getMyCourses = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const courses = await StudentCourseService_1.default.findCoursesByStudentId(req.user.userId);
        return ApiResponse_1.default.success(res, courses, "Get student courses successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Course id");
        }
        const course = await StudentCourseService_1.default.findCourseByIdAndStudentId(id, req.user.userId);
        return ApiResponse_1.default.success(res, course, "Get student course successfully");
    });
}
exports.default = new StudentCourseController();
