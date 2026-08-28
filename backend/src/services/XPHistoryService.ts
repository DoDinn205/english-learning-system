import prisma from "../config/Prisma";
import XPHistoryRepository from "../repositories/XPHistoryRepository";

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
        return await prisma.$transaction(
            async (tx) => {
                const xpHistory = await tx.xPHistory.create({
                    data: {
                        userId,
                        lessonId,
                        earnedXP: this.LESSON_XP,
                        reason: "Completed lesson"
                    }
                });
                await tx.user.update({
                    where: {
                        id: userId
                    },
                    data: {
                        totalXP: {
                            increment: this.LESSON_XP
                        }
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
        const existingXP = await XPHistoryRepository.findByUserAndQuiz(userId, quizId);
        if (existingXP) {
            return null;
        }
        return await prisma.$transaction(
            async (tx) => {
                const xpHistory = await tx.xPHistory.create({
                    data: {
                        userId,
                        quizId,
                        earnedXP: this.QUIZ_XP,
                        reason: "Completed quiz"
                    }
                });
                await tx.user.update({
                    where: {
                        id: userId
                    },
                    data: {
                        totalXP: {
                            increment: this.QUIZ_XP
                        }
                    }
                });
                return xpHistory;
            }
        );
    }
    public async getMyXPHistory(userId: string) {
        return await XPHistoryRepository.findAllByUser(userId);
    }
}

export default new XPHistoryService();