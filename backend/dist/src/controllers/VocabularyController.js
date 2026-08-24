"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const VocabularyService_1 = __importDefault(require("../services/VocabularyService"));
class VocabularyController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const vocabularies = await VocabularyService_1.default.findAll();
        return ApiResponse_1.default.success(res, vocabularies, "Get Vocabularies successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Vocabulary id");
        }
        const vocabulary = await VocabularyService_1.default.findById(id);
        return ApiResponse_1.default.success(res, vocabulary, "Get Vocabulary successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const vocabulary = await VocabularyService_1.default.create(data);
        return ApiResponse_1.default.success(res, vocabulary, "Create Vocabulary successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Vocabulary id");
        }
        const data = req.body;
        const vocabulary = await VocabularyService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, vocabulary, "Update Vocabulary successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Vocabulary id");
        }
        await VocabularyService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Vocabulary successfully");
    });
}
exports.default = new VocabularyController();
