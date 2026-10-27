"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const UserVocabularyService_1 = __importDefault(require("../services/UserVocabularyService"));
class UserVocabularyController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const userVocabularies = await UserVocabularyService_1.default.findAll();
        return ApiResponse_1.default.success(res, userVocabularies, "Get all user vocabularies successfully");
    });
    start = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const vocabularyId = req.params.vocabularyId;
        if (Array.isArray(vocabularyId)) {
            throw new ApiError_1.default(400, "Invalid vocabulary id");
        }
        const userVocabulary = await UserVocabularyService_1.default.start(req.user.userId, vocabularyId);
        return ApiResponse_1.default.success(res, userVocabulary, "Start vocabulary successfully");
    });
    master = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const vocabularyId = req.params.vocabularyId;
        if (Array.isArray(vocabularyId)) {
            throw new ApiError_1.default(400, "Invalid vocabulary id");
        }
        const userVocabulary = await UserVocabularyService_1.default.master(req.user.userId, vocabularyId);
        return ApiResponse_1.default.success(res, userVocabulary, "Master vocabulary successfully");
    });
    getMyVocabularies = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.user) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const vocabularies = await UserVocabularyService_1.default.getMyVocabularies(req.user.userId);
        return ApiResponse_1.default.success(res, vocabularies, "Get user vocabularies successfully");
    });
}
exports.default = new UserVocabularyController();
