"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const GrammarService_1 = __importDefault(require("../services/GrammarService"));
class GrammarController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const grammars = await GrammarService_1.default.findAll();
        return ApiResponse_1.default.success(res, grammars, "Get Grammars successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Grammar id");
        }
        const grammar = await GrammarService_1.default.findById(id);
        return ApiResponse_1.default.success(res, grammar, "Get Grammar successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const grammar = await GrammarService_1.default.create(data);
        return ApiResponse_1.default.success(res, grammar, "Create Grammar successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Grammar id");
        }
        const data = req.body;
        const grammar = await GrammarService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, grammar, "Update Grammar successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Grammar id");
        }
        await GrammarService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Grammar successfully");
    });
}
exports.default = new GrammarController();
