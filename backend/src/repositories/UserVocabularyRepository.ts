import prisma from "../config/Prisma";

class UserVocabularyRepository {
    public async findByUserAndVocabulary(
        userId: string,
        vocabularyId: string
    ) {
        return prisma.userVocabulary.findUnique({
            where: {
                userId_vocabularyId: {
                    userId,
                    vocabularyId
                }
            }
        });
    }
    public async create(
        userId: string,
        vocabularyId: string
    ) {
        return prisma.userVocabulary.create({
            data: {
                userId,
                vocabularyId,
                status: "LEARNING"
            }
        });
    }
    public async start(
        userId: string,
        vocabularyId: string
    ) {
        return prisma.userVocabulary.update({
            where: {
                userId_vocabularyId: {
                    userId,
                    vocabularyId
                }
            },
            data: {
                status: "LEARNING"
            }
        });
    }
    public async master(
        userId: string,
        vocabularyId: string
    ) {
        return prisma.userVocabulary.update({
            where: {
                userId_vocabularyId: {
                    userId,
                    vocabularyId
                }
            },
            data: {
                status: "MASTERED",
                reviewCount: {
                    increment: 1
                },
                nextReviewDate: null
            }
        });
    }
    public async findAllByUser(userId: string) {
        return prisma.userVocabulary.findMany({
            where: {
                userId
            },
            include: {
                vocabulary: {
                    include: {
                        image: true,
                        lesson: {
                            select: {
                                id: true,
                                title: true,
                                moduleId: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });
    }
}

export default new UserVocabularyRepository();