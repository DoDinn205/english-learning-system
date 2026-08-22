"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class UserRepository {
    async findAll() {
        return Prisma_1.default.user.findMany({
            orderBy: {
                createdAt: "desc"
            },
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.user.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true
            }
        });
    }
    async findByEmail(email) {
        return Prisma_1.default.user.findUnique({
            where: {
                email
            }
        });
    }
    async create(data) {
        return Prisma_1.default.user.create({
            data,
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true
            }
        });
    }
    async update(id, data) {
        return Prisma_1.default.user.update({
            where: {
                id
            },
            data,
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true
            }
        });
    }
    async delete(id) {
        return Prisma_1.default.user.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new UserRepository();
