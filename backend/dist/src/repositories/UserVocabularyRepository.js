"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class UserVocabularyRepository {
    async findAll() {
        return Prisma_1.default.userVocabulary.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                vocabulary: {
                    include: {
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
    async findByUserAndVocabulary(userId, vocabularyId) {
        return Prisma_1.default.userVocabulary.findUnique({
            where: {
                userId_vocabularyId: {
                    userId,
                    vocabularyId
                }
            }
        });
    }
    async create(userId, vocabularyId) {
        return Prisma_1.default.userVocabulary.create({
            data: {
                userId,
                vocabularyId,
                status: "LEARNING"
            }
        });
    }
    async start(userId, vocabularyId) {
        return Prisma_1.default.userVocabulary.update({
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
    async master(userId, vocabularyId) {
        return Prisma_1.default.userVocabulary.update({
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
    async findAllByUser(userId) {
        return Prisma_1.default.userVocabulary.findMany({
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
exports.default = new UserVocabularyRepository();
