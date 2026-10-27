"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const GrammarRepository_1 = __importDefault(require("../repositories/GrammarRepository"));
const LessonRepository_1 = __importDefault(require("../repositories/LessonRepository"));
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class GrammarService {
    async findAll() {
        const grammars = await GrammarRepository_1.default.findAll();
        return grammars;
    }
    async findById(id) {
        const grammar = await GrammarRepository_1.default.findById(id);
        if (!grammar) {
            throw new ApiError_1.default(404, "Grammar not found");
        }
        return grammar;
    }
    async create(data) {
        const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository_1.default.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await GrammarRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedGrammar = await GrammarRepository_1.default.findById(id);
        if (!existedGrammar) {
            throw new ApiError_1.default(404, "Grammar not found");
        }
        if (data.lessonId) {
            const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
            if (!existedLesson) {
                throw new ApiError_1.default(404, "Lesson not found");
            }
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository_1.default.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await GrammarRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedGrammar = await GrammarRepository_1.default.findById(id);
        if (!existedGrammar) {
            throw new ApiError_1.default(404, "Grammar not found");
        }
        return await GrammarRepository_1.default.delete(id);
    }
}
exports.default = new GrammarService();
