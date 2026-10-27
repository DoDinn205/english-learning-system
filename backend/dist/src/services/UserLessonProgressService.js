"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserLessonProgressRepository_1 = __importDefault(require("../repositories/UserLessonProgressRepository"));
const LessonRepository_1 = __importDefault(require("../repositories/LessonRepository"));
const XPHistoryService_1 = __importDefault(require("./XPHistoryService"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class UserLessonProgressService {
    async findAll() {
        return await UserLessonProgressRepository_1.default.findAll();
    }
    async start(userId, lessonId) {
        const lesson = await LessonRepository_1.default.findById(lessonId);
        if (!lesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        if (!lesson.isPublished) {
            throw new ApiError_1.default(409, "Lesson is not published");
        }
        const progress = await UserLessonProgressRepository_1.default.findByUserAndLesson(userId, lessonId);
        if (!progress) {
            return await UserLessonProgressRepository_1.default.create(userId, lessonId);
        }
        if (progress.status === "COMPLETED") {
            throw new ApiError_1.default(409, "Lesson has already been completed");
        }
        if (progress.status === "LEARNING") {
            return progress;
        }
        return await UserLessonProgressRepository_1.default.start(userId, lessonId);
    }
    async complete(userId, lessonId) {
        const lesson = await LessonRepository_1.default.findById(lessonId);
        if (!lesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        if (!lesson.isPublished) {
            throw new ApiError_1.default(409, "Lesson is not published");
        }
        let progress = await UserLessonProgressRepository_1.default.findByUserAndLesson(userId, lessonId);
        if (!progress) {
            progress = await UserLessonProgressRepository_1.default.create(userId, lessonId);
        }
        if (progress.status === "COMPLETED") {
            throw new ApiError_1.default(409, "Lesson has already been completed");
        }
        const completedProgress = await UserLessonProgressRepository_1.default.complete(userId, lessonId);
        await XPHistoryService_1.default.rewardLessonXP(userId, lessonId);
        return completedProgress;
    }
    async getMyProgress(userId) {
        return await UserLessonProgressRepository_1.default.findAllByUser(userId);
    }
}
exports.default = new UserLessonProgressService();
