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
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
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
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
        });
    }
    async findByIdWithPassword(id) {
        return Prisma_1.default.user.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                password: true
            }
        });
    }
    async findByEmail(email) {
        return Prisma_1.default.user.findUnique({
            where: {
                email
            },
            include: {
                role: true,
                avatar: {
                    select: {
                        fileUrl: true
                    }
                }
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
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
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
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
        });
    }
    async updateRank(userId, rankId) {
        return Prisma_1.default.user.update({
            where: {
                id: userId
            },
            data: {
                rankId
            },
            select: {
                id: true,
                rankId: true,
                totalXP: true
            }
        });
    }
    async deactivate(id) {
        return Prisma_1.default.user.update({
            where: {
                id
            },
            data: {
                status: "INACTIVE"
            },
            select: {
                id: true,
                fullName: true,
                email: true,
                status: true
            }
        });
    }
}
exports.default = new UserRepository();
