"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class CourseRepository {
    async findAll() {
        return Prisma_1.default.course.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.course.findUnique({
            where: {
                id
            }
        });
    }
    async findByCode(code) {
        return Prisma_1.default.course.findUnique({
            where: {
                code
            }
        });
    }
    async findBySlug(slug) {
        return Prisma_1.default.course.findUnique({
            where: {
                slug
            }
        });
    }
    async create(data) {
        return Prisma_1.default.course.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.course.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.course.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new CourseRepository();
