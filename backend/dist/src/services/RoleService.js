"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const RoleRepository_1 = __importDefault(require("../repositories/RoleRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class RoleService {
    async findAll() {
        const roles = await RoleRepository_1.default.findAll();
        return roles;
    }
    async findById(id) {
        const role = await RoleRepository_1.default.findById(id);
        if (!role) {
            throw new ApiError_1.default(404, "Role not found");
        }
        return role;
    }
    async create(data) {
        const existedRole = await RoleRepository_1.default.findByName(data.name);
        if (existedRole) {
            throw new ApiError_1.default(409, "Role name already exists");
        }
        return await RoleRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedRole = await RoleRepository_1.default.findById(id);
        if (!existedRole) {
            throw new ApiError_1.default(404, "Role not found");
        }
        if (data.name) {
            const roleWithSameName = await RoleRepository_1.default.findByName(data.name);
            if (roleWithSameName && roleWithSameName.id !== existedRole.id) {
                throw new ApiError_1.default(409, "Role name already exists");
            }
        }
        return await RoleRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedRole = await RoleRepository_1.default.findById(id);
        if (!existedRole) {
            throw new ApiError_1.default(404, "Role not found");
        }
        const isInUse = await RoleRepository_1.default.isRoleInUse(id);
        if (isInUse) {
            throw new ApiError_1.default(409, "Cannot delete a role that is being used by users");
        }
        return await RoleRepository_1.default.delete(id);
    }
}
exports.default = new RoleService();
