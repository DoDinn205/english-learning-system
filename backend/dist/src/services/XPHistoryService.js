"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
const XPHistoryRepository_1 = __importDefault(require("../repositories/XPHistoryRepository"));
class XPHistoryService {
    LESSON_XP = 10;
    QUIZ_XP = 20;
    async rewardLessonXP(userId, lessonId) {
        return await Prisma_1.default.$transaction(async (tx) => {
            const existingXP = await tx.xPHistory.findFirst({
                where: {
                    userId,
                    lessonId
                }
            });
            if (existingXP) {
                return null;
            }
            const xpHistory = await tx.xPHistory.create({
                data: {
                    userId,
                    lessonId,
                    earnedXP: this.LESSON_XP,
                    reason: "Completed lesson"
                }
            });
            const user = await tx.user.update({
                where: {
                    id: userId
                },
                data: {
                    totalXP: {
                        increment: this.LESSON_XP
                    }
                },
                select: {
                    totalXP: true
                }
            });
            const rank = await tx.rank.findFirst({
                where: {
                    minXP: {
                        lte: user.totalXP
                    },
                    maxXP: {
                        gte: user.totalXP
                    }
                }
            });
            await tx.user.update({
                where: {
                    id: userId
                },
                data: {
                    rankId: rank
                        ? rank.id
                        : null
                }
            });
            return xpHistory;
        });
    }
    async rewardQuizXP(userId, quizId) {
        return await Prisma_1.default.$transaction(async (tx) => {
            const existingXP = await tx.xPHistory.findFirst({
                where: {
                    userId,
                    quizId
                }
            });
            if (existingXP) {
                return null;
            }
            const xpHistory = await tx.xPHistory.create({
                data: {
                    userId,
                    quizId,
                    earnedXP: this.QUIZ_XP,
                    reason: "Completed quiz"
                }
            });
            const user = await tx.user.update({
                where: {
                    id: userId
                },
                data: {
                    totalXP: {
                        increment: this.QUIZ_XP
                    }
                },
                select: {
                    totalXP: true
                }
            });
            const rank = await tx.rank.findFirst({
                where: {
                    minXP: {
                        lte: user.totalXP
                    },
                    maxXP: {
                        gte: user.totalXP
                    }
                }
            });
            await tx.user.update({
                where: {
                    id: userId
                },
                data: {
                    rankId: rank
                        ? rank.id
                        : null
                }
            });
            return xpHistory;
        });
    }
    async getAll() {
        return await XPHistoryRepository_1.default.findAll();
    }
    async getMyXPHistory(userId) {
        return await XPHistoryRepository_1.default.findAllByUser(userId);
    }
}
exports.default = new XPHistoryService();
