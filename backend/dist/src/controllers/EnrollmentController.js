"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const EnrollmentService_1 = __importDefault(require("../services/EnrollmentService"));
class EnrollmentController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const enrollments = await EnrollmentService_1.default.findAll();
        return ApiResponse_1.default.success(res, enrollments, "Get Enrollments successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const { userId, courseId } = req.body;
        const enrollment = await EnrollmentService_1.default.create(userId, courseId);
        return ApiResponse_1.default.success(res, enrollment, "Create Enrollment successfully", 201);
    });
    enroll = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const courseId = req.params.courseId;
        if (Array.isArray(courseId)) {
            throw new ApiError_1.default(400, "Invalid course id");
        }
        const enrollment = await EnrollmentService_1.default.enroll(req.user.userId, courseId);
        return ApiResponse_1.default.success(res, enrollment, "Enroll course successfully", 201);
    });
    getMyEnrollments = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const enrollments = await EnrollmentService_1.default.getMyEnrollments(req.user.userId);
        return ApiResponse_1.default.success(res, enrollments, "Get enrollments successfully");
    });
    unenroll = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const courseId = req.params.courseId;
        if (Array.isArray(courseId)) {
            throw new ApiError_1.default(400, "Invalid course id");
        }
        const enrollment = await EnrollmentService_1.default.unenroll(req.user.userId, courseId);
        return ApiResponse_1.default.success(res, enrollment, "Unenroll course successfully");
    });
    deleteById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid enrollment id");
        }
        await EnrollmentService_1.default.deleteById(id);
        return ApiResponse_1.default.success(res, null, "Delete Enrollment successfully");
    });
}
exports.default = new EnrollmentController();
