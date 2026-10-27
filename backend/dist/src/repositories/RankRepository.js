"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class RankRepository {
    async findAll() {
        return Prisma_1.default.rank.findMany({
            orderBy: {
                minXP: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.rank.findUnique({
            where: {
                id
            }
        });
    }
    async findByName(name) {
        return Prisma_1.default.rank.findUnique({
            where: {
                name
            }
        });
    }
    async create(data) {
        return Prisma_1.default.rank.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.rank.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.rank.delete({
            where: {
                id
            }
        });
    }
    async findOverlap(newMinXP, newMaxXP, excludeId) {
        return Prisma_1.default.rank.findFirst({
            where: {
                maxXP: {
                    gte: newMinXP
                },
                minXP: {
                    lte: newMaxXP
                },
                ...(excludeId ? {
                    id: {
                        not: excludeId
                    }
                } : {})
            }
        });
    }
    async findByXP(totalXP) {
        return Prisma_1.default.rank.findFirst({
            where: {
                minXP: {
                    lte: totalXP
                },
                maxXP: {
                    gte: totalXP
                }
            }
        });
    }
}
exports.default = new RankRepository();
