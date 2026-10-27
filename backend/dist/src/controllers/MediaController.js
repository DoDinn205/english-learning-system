"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const MediaService_1 = __importDefault(require("../services/MediaService"));
class MediaController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const mediaList = await MediaService_1.default.findAll();
        return ApiResponse_1.default.success(res, mediaList, "Get Media list successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Media id");
        }
        const media = await MediaService_1.default.findById(id);
        return ApiResponse_1.default.success(res, media, "Get Media successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const media = await MediaService_1.default.create(data);
        return ApiResponse_1.default.success(res, media, "Create Media successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Media id");
        }
        const data = req.body;
        const media = await MediaService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, media, "Update Media successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Media id");
        }
        await MediaService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Media successfully");
    });
    upload = (0, AsyncHandler_1.default)(async (req, res) => {
        if (!req.file) {
            throw new ApiError_1.default(400, "Image file is required");
        }
        const media = await MediaService_1.default.upload(req.file);
        return ApiResponse_1.default.success(res, media, "Image uploaded successfully");
    });
}
exports.default = new MediaController();
