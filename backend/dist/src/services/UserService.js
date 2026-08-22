"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepository_1 = __importDefault(require("../repositories/UserRepository"));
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
        return await UserRepository_1.default.delete(id);
    }
}
exports.default = new UserService();
