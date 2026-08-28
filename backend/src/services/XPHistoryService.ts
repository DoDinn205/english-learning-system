import prisma from "../config/Prisma";
import XPHistoryRepository from "../repositories/XPHistoryRepository";
import RankRepository from "../repositories/RankRepository";
import UserRepository from "../repositories/UserRepository";

class XPHistoryService {
    private readonly LESSON_XP = 10;
    private readonly QUIZ_XP = 20;
    public async rewardLessonXP(
        userId: string,
        lessonId: string
    ) {
        const existingXP = await XPHistoryRepository.findByUserAndLesson(userId, lessonId);
        if (existingXP) {
            return null;
        }
        const result = await prisma.$transaction(
            async (tx) => {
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
                        id: true,
                        totalXP: true
                    }
                });
                return {
                    xpHistory,
                    totalXP: user.totalXP
                };
            }
        );
        await this.updateUserRank(
            userId,
            result.totalXP
        );
        return result.xpHistory;
    }
    public async rewardQuizXP(
        userId: string,
        quizId: string
    ) {
        const existingXP = await XPHistoryRepository.findByUserAndQuiz(userId, quizId);
        if (existingXP) {
            return null;
        }
        const result = await prisma.$transaction(
            async (tx) => {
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
                        id: true,
                        totalXP: true
                    }
                });
                return {
                    xpHistory,
                    totalXP: user.totalXP
                };
            }
        );
        await this.updateUserRank(
            userId,
            result.totalXP
        );
        return result.xpHistory;
    }
    private async updateUserRank(
        userId: string,
        totalXP: number
    ) {
        const rank = await RankRepository.findByXP(totalXP);
        await UserRepository.updateRank(
            userId,
            rank ? rank.id : null
        );
    }
    public async getMyXPHistory(userId: string) {
        return await XPHistoryRepository.findAllByUser(userId);
    }
}

export default new XPHistoryService();