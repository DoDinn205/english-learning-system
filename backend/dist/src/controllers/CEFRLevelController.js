"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const CEFRLevelService_1 = __importDefault(require("../services/CEFRLevelService"));
class CEFRLevelController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const levels = await CEFRLevelService_1.default.findAll();
        return ApiResponse_1.default.success(res, levels, "Get CEFR Levels successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid CEFR Level id");
        }
        const level = await CEFRLevelService_1.default.findById(id);
        return ApiResponse_1.default.success(res, level, "Get CEFR Level successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const { code, name, description } = req.body;
        const level = await CEFRLevelService_1.default.create({
            code,
            name,
            description
        });
        return ApiResponse_1.default.success(res, level, "Create CEFR Level successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid CEFR Level id");
        }
        const { code, name, description } = req.body;
        const level = await CEFRLevelService_1.default.update(id, {
            code,
            name,
            description
        });
        return ApiResponse_1.default.success(res, level, "Update CEFR Level successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid CEFR Level id");
        }
        await CEFRLevelService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete CEFR Level successfully");
    });
}
exports.default = new CEFRLevelController();
