"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class XPHistoryRepository {
    async findAll() {
        return Prisma_1.default.xPHistory.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        totalXP: true,
                        rank: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    }
                },
                lesson: {
                    select: {
                        id: true,
                        title: true
                    }
                },
                quiz: {
                    select: {
                        id: true,
                        title: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    async create(userId, earnedXP, reason, lessonId, quizId) {
        return Prisma_1.default.xPHistory.create({
            data: {
                userId,
                lessonId,
                quizId,
                earnedXP,
                reason
            }
        });
    }
    async findAllByUser(userId) {
        return Prisma_1.default.xPHistory.findMany({
            where: {
                userId
            },
            include: {
                lesson: {
                    select: {
                        id: true,
                        title: true
                    }
                },
                quiz: {
                    select: {
                        id: true,
                        title: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    async findByUserAndLesson(userId, lessonId) {
        return Prisma_1.default.xPHistory.findFirst({
            where: {
                userId,
                lessonId
            }
        });
    }
    async findByUserAndQuiz(userId, quizId) {
        return Prisma_1.default.xPHistory.findFirst({
            where: {
                userId,
                quizId
            }
        });
    }
}
exports.default = new XPHistoryRepository();
