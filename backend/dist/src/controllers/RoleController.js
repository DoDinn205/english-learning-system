"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AsyncHandler_1 = __importDefault(require("../utils/AsyncHandler"));
const ApiResponse_1 = __importDefault(require("../common/ApiResponse"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const RoleService_1 = __importDefault(require("../services/RoleService"));
class RoleController {
    getAll = (0, AsyncHandler_1.default)(async (req, res) => {
        const roles = await RoleService_1.default.findAll();
        return ApiResponse_1.default.success(res, roles, "Get Roles successfully");
    });
    getById = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Role id");
        }
        const role = await RoleService_1.default.findById(id);
        return ApiResponse_1.default.success(res, role, "Get Role successfully");
    });
    create = (0, AsyncHandler_1.default)(async (req, res) => {
        const data = req.body;
        const role = await RoleService_1.default.create(data);
        return ApiResponse_1.default.success(res, role, "Create Role successfully", 201);
    });
    update = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Role id");
        }
        const data = req.body;
        const role = await RoleService_1.default.update(id, data);
        return ApiResponse_1.default.success(res, role, "Update Role successfully");
    });
    delete = (0, AsyncHandler_1.default)(async (req, res) => {
        const id = req.params.id;
        if (Array.isArray(id)) {
            throw new ApiError_1.default(400, "Invalid Role id");
        }
        await RoleService_1.default.delete(id);
        return ApiResponse_1.default.success(res, null, "Delete Role successfully");
    });
}
exports.default = new RoleController();
