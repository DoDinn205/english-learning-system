"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const RankService_1 = __importDefault(require("../services/RankService"));
class RankController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const ranks = await RankService_1.default.findAll();
        return ApiResponse_1.default.success(res, ranks, "Get Ranks successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Rank id");
        }
        const rank = await RankService_1.default.findById(id);
        return ApiResponse_1.default.success(res, rank, "Get Rank successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const rank = await RankService_1.default.create(data);
        return ApiResponse_1.default.success(res, rank, "Create Rank successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Rank id");
        }
        const data = req.body;
        const rank = await RankService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, rank, "Update Rank successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Rank id");
        }
        await RankService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Rank successfully");
    });
}
exports.default = new RankController();
