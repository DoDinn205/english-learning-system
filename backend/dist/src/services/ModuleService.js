"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ModuleRepository_1 = __importDefault(require("../repositories/ModuleRepository"));
const CourseRepository_1 = __importDefault(require("../repositories/CourseRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class ModuleService {
    async findAll() {
        const modules = await ModuleRepository_1.default.findAll();
        return modules;
    }
    async findById(id) {
        const module = await ModuleRepository_1.default.findById(id);
        if (!module) {
            throw new ApiError_1.default(404, "Module not found");
        }
        return module;
    }
    async create(data) {
        const existedCourse = await CourseRepository_1.default.findById(data.courseId);
        if (!existedCourse) {
            throw new ApiError_1.default(404, "Course not found");
        }
        const existedModule = await ModuleRepository_1.default.findByCourseAndOrderIndex(data.courseId, data.orderIndex);
        if (existedModule) {
            throw new ApiError_1.default(409, "Module order index already exists in this course");
        }
        return await ModuleRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedModule = await ModuleRepository_1.default.findById(id);
        if (!existedModule) {
            throw new ApiError_1.default(404, "Module not found");
        }
        if (data.courseId) {
            const existedCourse = await CourseRepository_1.default.findById(data.courseId);
            if (!existedCourse) {
                throw new ApiError_1.default(404, "Course not found");
            }
        }
        if (data.courseId || data.orderIndex !== undefined) {
            const courseId = data.courseId ?? existedModule.courseId;
            const orderIndex = data.orderIndex ?? existedModule.orderIndex;
            const moduleWithSameOrder = await ModuleRepository_1.default.findByCourseAndOrderIndex(courseId, orderIndex);
            if (moduleWithSameOrder &&
                moduleWithSameOrder.id !== existedModule.id) {
                throw new ApiError_1.default(409, "Module order index already exists in this course");
            }
        }
        return await ModuleRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedModule = await ModuleRepository_1.default.findById(id);
        if (!existedModule) {
            throw new ApiError_1.default(404, "Module not found");
        }
        const hasLessons = await ModuleRepository_1.default.hasLessons(id);
        if (hasLessons) {
            throw new ApiError_1.default(409, "Cannot delete Module because it contains lessons");
        }
        return await ModuleRepository_1.default.delete(id);
    }
}
exports.default = new ModuleService();
