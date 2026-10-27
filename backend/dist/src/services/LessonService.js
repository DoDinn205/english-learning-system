"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const LessonRepository_1 = __importDefault(require("../repositories/LessonRepository"));
const ModuleRepository_1 = __importDefault(require("../repositories/ModuleRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class LessonService {
    async findAll() {
        const lessons = await LessonRepository_1.default.findAll();
        return lessons;
    }
    async findById(id) {
        const lesson = await LessonRepository_1.default.findById(id);
        if (!lesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        return lesson;
    }
    async findPublishedById(id) {
        const lesson = await LessonRepository_1.default.findPublishedById(id);
        if (!lesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        return lesson;
    }
    async create(data) {
        const existedModule = await ModuleRepository_1.default.findById(data.moduleId);
        if (!existedModule) {
            throw new ApiError_1.default(404, "Module not found");
        }
        const existedLesson = await LessonRepository_1.default.findByModuleAndOrderIndex(data.moduleId, data.orderIndex);
        if (existedLesson) {
            throw new ApiError_1.default(409, "Lesson order index already exists in this module");
        }
        return await LessonRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedLesson = await LessonRepository_1.default.findById(id);
        if (!existedLesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        if (data.moduleId) {
            const existedModule = await ModuleRepository_1.default.findById(data.moduleId);
            if (!existedModule) {
                throw new ApiError_1.default(404, "Module not found");
            }
        }
        if (data.moduleId ||
            data.orderIndex !== undefined) {
            const moduleId = data.moduleId ?? existedLesson.moduleId;
            const orderIndex = data.orderIndex ?? existedLesson.orderIndex;
            const lessonWithSameOrder = await LessonRepository_1.default.findByModuleAndOrderIndex(moduleId, orderIndex);
            if (lessonWithSameOrder &&
                lessonWithSameOrder.id !== existedLesson.id) {
                throw new ApiError_1.default(409, "Lesson order index already exists in this module");
            }
        }
        return await LessonRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedLesson = await LessonRepository_1.default.findById(id);
        if (!existedLesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        return await LessonRepository_1.default.delete(id);
    }
}
exports.default = new LessonService();
