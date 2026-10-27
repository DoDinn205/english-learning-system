"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const UserService_1 = __importDefault(require("../services/UserService"));
class UserController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const users = await UserService_1.default.findAll();
        return ApiResponse_1.default.success(res, users, "Get Users successfully");
    });
    getMyProfile = (0, AsyncHandler_1.default)(async (req, res) => {
        const userId = req.user?.userId;
        if (!userId) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const user = await UserService_1.default.findById(userId);
        return ApiResponse_1.default.success(res, user, "Get profile successfully");
    });
    updateMyProfile = (0, AsyncHandler_1.default)(async (req, res) => {
        const userId = req.user?.userId;
        if (!userId) {
            throw new ApiError_1.default(401, "Unauthorized");
        }
        const data = req.body;
        const user = await UserService_1.default.update(userId, {
            fullName: data.fullName,
            avatarMediaId: data.avatarMediaId
        });
        return ApiResponse_1.default.success(res, user, "Update profile successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid User id");
        }
        const user = await UserService_1.default.findById(id);
        return ApiResponse_1.default.success(res, user, "Get User successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const user = await UserService_1.default.create(data);
        return ApiResponse_1.default.success(res, user, "Create User successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid User id");
        }
        const data = req.body;
        const user = await UserService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, user, "Update User successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid User id");
        }
        await UserService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete User successfully");
    });
}
exports.default = new UserController();
