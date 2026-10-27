"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class LessonRepository {
    async findAll() {
        return Prisma_1.default.lesson.findMany({
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.lesson.findUnique({
            where: {
                id
            }
        });
    }
    async findPublishedById(id) {
        return Prisma_1.default.lesson.findFirst({
            where: {
                id,
                isPublished: true
            },
            include: {
                vocabularies: {
                    orderBy: {
                        word: "asc"
                    }
                },
                grammars: {
                    orderBy: {
                        createdAt: "desc"
                    }
                },
                quizzes: {
                    where: {
                        isPublished: true
                    },
                    orderBy: {
                        createdAt: "desc"
                    }
                }
            }
        });
    }
    async findByModuleAndOrderIndex(moduleId, orderIndex) {
        return Prisma_1.default.lesson.findUnique({
            where: {
                moduleId_orderIndex: {
                    moduleId,
                    orderIndex
                }
            }
        });
    }
    async create(data) {
        return Prisma_1.default.lesson.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.lesson.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.lesson.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new LessonRepository();
