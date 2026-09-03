import prisma from "../config/Prisma";

import XPHistoryRepository from "../repositories/XPHistoryRepository";

class XPHistoryService {
    private readonly LESSON_XP = 10;
    private readonly QUIZ_XP = 20;
    public async rewardLessonXP(
        userId: string,
        lessonId: string
    ) {
        return await prisma.$transaction(
            async (tx) => {
                const existingXP =
                    await tx.xPHistory.findFirst({
                        where: {
                            userId,
                            lessonId
                        }
                    });
                if (existingXP) {
                    return null;
                }
                const xpHistory =
                    await tx.xPHistory.create({
                        data: {
                            userId,
                            lessonId,
                            earnedXP: this.LESSON_XP,
                            reason: "Completed lesson"
                        }
                    });
                const user =
                    await tx.user.update({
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
                const rank =
                    await tx.rank.findFirst({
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
            }
        );
    }
    public async rewardQuizXP(
        userId: string,
        quizId: string
    ) {
        return await prisma.$transaction(
            async (tx) => {
                const existingXP =
                    await tx.xPHistory.findFirst({
                        where: {
                            userId,
                            quizId
                        }
                    });

                if (existingXP) {
                    return null;
                }
                const xpHistory =
                    await tx.xPHistory.create({
                        data: {
                            userId,
                            quizId,
                            earnedXP: this.QUIZ_XP,
                            reason: "Completed quiz"
                        }
                    });
                const user =
                    await tx.user.update({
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
                const rank =
                    await tx.rank.findFirst({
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
            }
        );
    }
    public async getAll() {
        return await XPHistoryRepository.findAll();
    }
    public async getMyXPHistory(
        userId: string
    ) {
        return await XPHistoryRepository.findAllByUser(
            userId
        );
    }
}

export default new XPHistoryService();