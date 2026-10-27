"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class CEFRLevelRepository {
    async findAll() {
        return Prisma_1.default.cEFRLevel.findMany({
            orderBy: {
                code: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.cEFRLevel.findUnique({
            where: {
                id
            }
        });
    }
    async findByCode(code) {
        return Prisma_1.default.cEFRLevel.findUnique({
            where: {
                code
            }
        });
    }
    async hasCourses(levelId) {
        const count = await Prisma_1.default.course.count({
            where: {
                levelId
            }
        });
        return count > 0;
    }
    async create(data) {
        return Prisma_1.default.cEFRLevel.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.cEFRLevel.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.cEFRLevel.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new CEFRLevelRepository();
