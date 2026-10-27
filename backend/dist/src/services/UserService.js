"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
const RoleRepository_1 = __importDefault(require("../repositories/RoleRepository"));
const RankRepository_1 = __importDefault(require("../repositories/RankRepository"));
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserService {
    async findAll() {
        const users = await UserRepository_1.default.findAll();
        return users;
    }
    async findById(id) {
        const user = await UserRepository_1.default.findById(id);
        if (!user) {
            throw new ApiError_1.default(404, "User not found");
        }
        return user;
    }
    async create(data) {
        const existedUser = await UserRepository_1.default.findByEmail(data.email);
        if (existedUser) {
            throw new ApiError_1.default(409, "User email already exists");
        }
        const existedRole = await RoleRepository_1.default.findById(data.roleId);
        if (!existedRole) {
            throw new ApiError_1.default(404, "Role not found");
        }
        if (data.rankId) {
            const existedRank = await RankRepository_1.default.findById(data.rankId);
            if (!existedRank) {
                throw new ApiError_1.default(404, "Rank not found");
            }
        }
        if (data.avatarMediaId) {
            const existedMedia = await MediaRepository_1.default.findById(data.avatarMediaId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
        const userData = {
            ...data,
            password: hashedPassword
        };
        return await UserRepository_1.default.create(userData);
    }
    async update(id, data) {
        const existedUser = await UserRepository_1.default.findById(id);
        if (!existedUser) {
            throw new ApiError_1.default(404, "User not found");
        }
        if (data.email) {
            const userWithSameEmail = await UserRepository_1.default.findByEmail(data.email);
            if (userWithSameEmail && userWithSameEmail.id !== existedUser.id) {
                throw new ApiError_1.default(409, "User email already exists");
            }
        }
        if (data.roleId) {
            const existedRole = await RoleRepository_1.default.findById(data.roleId);
            if (!existedRole) {
                throw new ApiError_1.default(404, "Role not found");
            }
        }
        if (data.rankId) {
            const existedRank = await RankRepository_1.default.findById(data.rankId);
            if (!existedRank) {
                throw new ApiError_1.default(404, "Rank not found");
            }
        }
        if (data.avatarMediaId) {
            const existedMedia = await MediaRepository_1.default.findById(data.avatarMediaId);
            if (!existedMedia) {
                throw new ApiError_1.default(404, "Media not found");
            }
        }
        const userData = {
            ...data
        };
        if (data.password) {
            userData.password = await bcrypt_1.default.hash(data.password, 10);
        }
        return await UserRepository_1.default.update(id, userData);
    }
    async delete(id) {
        const existedUser = await UserRepository_1.default.findById(id);
        if (!existedUser) {
            throw new ApiError_1.default(404, "User not found");
        }
        if (existedUser.status === "INACTIVE") {
            throw new ApiError_1.default(409, "User is already inactive");
        }
        return await UserRepository_1.default.deactivate(id);
    }
}
exports.default = new UserService();
