"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class UserLessonProgressRepository {
    async findAll() {
        return Prisma_1.default.userLessonProgress.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                lesson: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        moduleId: true
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });
    }
    async findByUserAndLesson(userId, lessonId) {
        return Prisma_1.default.userLessonProgress.findUnique({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            }
        });
    }
    async create(userId, lessonId) {
        return Prisma_1.default.userLessonProgress.create({
            data: {
                userId,
                lessonId,
                status: "LEARNING"
            }
        });
    }
    async start(userId, lessonId) {
        return Prisma_1.default.userLessonProgress.update({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            },
            data: {
                status: "LEARNING"
            }
        });
    }
    async complete(userId, lessonId) {
        return Prisma_1.default.userLessonProgress.update({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId
                }
            },
            data: {
                status: "COMPLETED",
                completedAt: new Date()
            }
        });
    }
    async findAllByUser(userId) {
        return Prisma_1.default.userLessonProgress.findMany({
            where: {
                userId
            },
            include: {
                lesson: {
                    select: {
                        id: true,
                        title: true,
                        description: true,
                        moduleId: true
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });
    }
}
exports.default = new UserLessonProgressRepository();
