"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserVocabularyRepository_1 = __importDefault(require("../repositories/UserVocabularyRepository"));
const VocabularyRepository_1 = __importDefault(require("../repositories/VocabularyRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class UserVocabularyService {
    async findAll() {
        return await UserVocabularyRepository_1.default.findAll();
    }
    async start(userId, vocabularyId) {
        const vocabulary = await VocabularyRepository_1.default.findById(vocabularyId);
        if (!vocabulary) {
            throw new ApiError_1.default(404, "Vocabulary not found");
        }
        const userVocabulary = await UserVocabularyRepository_1.default.findByUserAndVocabulary(userId, vocabularyId);
        if (!userVocabulary) {
            return await UserVocabularyRepository_1.default.create(userId, vocabularyId);
        }
        if (userVocabulary.status === "MASTERED") {
            throw new ApiError_1.default(409, "Vocabulary has already been mastered");
        }
        if (userVocabulary.status === "LEARNING") {
            return userVocabulary;
        }
        return await UserVocabularyRepository_1.default.start(userId, vocabularyId);
    }
    async master(userId, vocabularyId) {
        const vocabulary = await VocabularyRepository_1.default.findById(vocabularyId);
        if (!vocabulary) {
            throw new ApiError_1.default(404, "Vocabulary not found");
        }
        let userVocabulary = await UserVocabularyRepository_1.default.findByUserAndVocabulary(userId, vocabularyId);
        if (!userVocabulary) {
            userVocabulary = await UserVocabularyRepository_1.default.create(userId, vocabularyId);
        }
        if (userVocabulary.status === "MASTERED") {
            throw new ApiError_1.default(409, "Vocabulary has already been mastered");
        }
        return await UserVocabularyRepository_1.default.master(userId, vocabularyId);
    }
    async getMyVocabularies(userId) {
        return await UserVocabularyRepository_1.default.findAllByUser(userId);
    }
}
exports.default = new UserVocabularyService();
