"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class ModuleRepository {
    async findAll() {
        return Prisma_1.default.module.findMany({
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.module.findUnique({
            where: {
                id
            }
        });
    }
    async findByCourseAndOrderIndex(courseId, orderIndex) {
        return Prisma_1.default.module.findUnique({
            where: {
                courseId_orderIndex: {
                    courseId,
                    orderIndex
                }
            }
        });
    }
    async hasLessons(moduleId) {
        const count = await Prisma_1.default.lesson.count({
            where: {
                moduleId
            }
        });
        return count > 0;
    }
    async create(data) {
        return Prisma_1.default.module.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.module.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.module.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new ModuleRepository();
