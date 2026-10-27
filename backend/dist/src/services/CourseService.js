"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CourseRepository_1 = __importDefault(require("../repositories/CourseRepository"));
const CEFRLevelRepository_1 = __importDefault(require("../repositories/CEFRLevelRepository"));
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class CourseService {
    async findAll() {
        const courses = await CourseRepository_1.default.findAll();
        return courses;
    }
    async findById(id) {
        const course = await CourseRepository_1.default.findById(id);
        if (!course) {
            throw new ApiError_1.default(404, "Course not found");
        }
        return course;
    }
    async findPublishedById(id) {
        const course = await CourseRepository_1.default.findPublishedById(id);
        if (!course) {
            throw new ApiError_1.default(404, "Course not found");
        }
        return course;
    }
    async create(data) {
        const existedCourseCode = await CourseRepository_1.default.findByCode(data.code);
        if (existedCourseCode) {
            throw new ApiError_1.default(409, "Course code already exists");
        }
        const existedCourseSlug = await CourseRepository_1.default.findBySlug(data.slug);
        if (existedCourseSlug) {
            throw new ApiError_1.default(409, "Course slug already exists");
        }
        const level = await CEFRLevelRepository_1.default.findById(data.levelId);
        if (!level) {
            throw new ApiError_1.default(404, "CEFR Level not found");
        }
        const user = await UserRepository_1.default.findById(data.createdBy);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        if (data.thumbnailId) {
            const media = await MediaRepository_1.default.findById(data.thumbnailId);
            if (!media) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await CourseRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedCourse = await CourseRepository_1.default.findById(id);
        if (!existedCourse) {
            throw new ApiError_1.default(404, "Course not found");
        }
        if (data.code) {
            const courseWithSameCode = await CourseRepository_1.default.findByCode(data.code);
            if (courseWithSameCode && courseWithSameCode.id !== existedCourse.id) {
                throw new ApiError_1.default(409, "Course code already exists");
            }
        }
        if (data.slug) {
            const courseWithSameSlug = await CourseRepository_1.default.findBySlug(data.slug);
            if (courseWithSameSlug && courseWithSameSlug.id !== existedCourse.id) {
                throw new ApiError_1.default(409, "Course slug already exists");
            }
        }
        if (data.levelId) {
            const level = await CEFRLevelRepository_1.default.findById(data.levelId);
            if (!level) {
                throw new ApiError_1.default(404, "CEFR Level not found");
            }
        }
        if (data.thumbnailId) {
            const media = await MediaRepository_1.default.findById(data.thumbnailId);
            if (!media) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await CourseRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedCourse = await CourseRepository_1.default.findById(id);
        if (!existedCourse) {
            throw new ApiError_1.default(404, "Course not found");
        }
        return await CourseRepository_1.default.delete(id);
    }
}
exports.default = new CourseService();
