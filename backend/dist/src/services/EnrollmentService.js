"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const EnrollmentRepository_1 = __importDefault(require("../repositories/EnrollmentRepository"));
const CourseRepository_1 = __importDefault(require("../repositories/CourseRepository"));
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class EnrollmentService {
    async findAll() {
        return await EnrollmentRepository_1.default.findAll();
    }
    async create(userId, courseId) {
        const user = await UserRepository_1.default.findById(userId);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        const course = await CourseRepository_1.default.findById(courseId);
        if (!course) {
            throw new ApiError_1.default(404, "Course not found");
        }
        if (!course.isPublished) {
            throw new ApiError_1.default(409, "Course is not published");
        }
        const existingEnrollment = await EnrollmentRepository_1.default.findByUserAndCourse(userId, courseId);
        if (existingEnrollment) {
            throw new ApiError_1.default(409, "User is already enrolled in this course");
        }
        return await EnrollmentRepository_1.default.create({
            userId,
            courseId
        });
    }
    async enroll(userId, courseId) {
        const course = await CourseRepository_1.default.findById(courseId);
        if (!course) {
            throw new ApiError_1.default(404, "Course not found");
        }
        if (!course.isPublished) {
            throw new ApiError_1.default(409, "Course is not published");
        }
        const existingEnrollment = await EnrollmentRepository_1.default.findByUserAndCourse(userId, courseId);
        if (existingEnrollment) {
            throw new ApiError_1.default(409, "You have already enrolled in this course");
        }
        return await EnrollmentRepository_1.default.create({
            userId,
            courseId
        });
    }
    async getMyEnrollments(userId) {
        return await EnrollmentRepository_1.default.findAllByUser(userId);
    }
    async unenroll(userId, courseId) {
        const enrollment = await EnrollmentRepository_1.default.findByUserAndCourse(userId, courseId);
        if (!enrollment) {
            throw new ApiError_1.default(404, "Enrollment not found");
        }
        return await EnrollmentRepository_1.default.delete(userId, courseId);
    }
    async deleteById(id) {
        const enrollment = await EnrollmentRepository_1.default.findById(id);
        if (!enrollment) {
            throw new ApiError_1.default(404, "Enrollment not found");
        }
        return await EnrollmentRepository_1.default.deleteById(id);
    }
}
exports.default = new EnrollmentService();
