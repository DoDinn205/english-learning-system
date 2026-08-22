"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const ModuleService_1 = __importDefault(require("../services/ModuleService"));
class ModuleController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const modules = await ModuleService_1.default.findAll();
        return ApiResponse_1.default.success(res, modules, "Get Modules successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Module id");
        }
        const module = await ModuleService_1.default.findById(id);
        return ApiResponse_1.default.success(res, module, "Get Module successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const module = await ModuleService_1.default.create(data);
        return ApiResponse_1.default.success(res, module, "Create Module successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Module id");
        }
        const data = req.body;
        const module = await ModuleService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, module, "Update Module successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Module id");
        }
        await ModuleService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Module successfully");
    });
}
exports.default = new ModuleController();
