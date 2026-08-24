"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const VocabularyRepository_1 = __importDefault(require("../repositories/VocabularyRepository"));
const LessonRepository_1 = __importDefault(require("../repositories/LessonRepository"));
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class VocabularyService {
    async findAll() {
        const vocabularies = await VocabularyRepository_1.default.findAll();
        return vocabularies;
    }
    async findById(id) {
        const vocabulary = await VocabularyRepository_1.default.findById(id);
        if (!vocabulary) {
            throw new ApiError_1.default(404, "Vocabulary not found");
        }
        return vocabulary;
    }
    async create(data) {
        const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError_1.default(404, "Lesson not found");
        }
        const existedVocabulary = await VocabularyRepository_1.default.findByLessonAndWord(data.lessonId, data.word);
        if (existedVocabulary) {
            throw new ApiError_1.default(409, "Vocabulary already exists in this lesson");
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository_1.default.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await VocabularyRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedVocabulary = await VocabularyRepository_1.default.findById(id);
        if (!existedVocabulary) {
            throw new ApiError_1.default(404, "Vocabulary not found");
        }
        if (data.lessonId) {
            const existedLesson = await LessonRepository_1.default.findById(data.lessonId);
            if (!existedLesson) {
                throw new ApiError_1.default(404, "Lesson not found");
            }
        }
        if (data.lessonId || data.word) {
            const lessonId = data.lessonId ?? existedVocabulary.lessonId;
            const word = data.word ?? existedVocabulary.word;
            const vocabularyWithSameWord = await VocabularyRepository_1.default.findByLessonAndWord(lessonId, word);
            if (vocabularyWithSameWord && vocabularyWithSameWord.id !== existedVocabulary.id) {
                throw new ApiError_1.default(409, "Vocabulary already exists in this lesson");
            }
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository_1.default.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        return await VocabularyRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedVocabulary = await VocabularyRepository_1.default.findById(id);
        if (!existedVocabulary) {
            throw new ApiError_1.default(404, "Vocabulary not found");
        }
        return await VocabularyRepository_1.default.delete(id);
    }
}
exports.default = new VocabularyService();
