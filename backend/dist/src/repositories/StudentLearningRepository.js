"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class StudentLearningRepository {
    async findCourseLearningData(courseId, userId) {
        return Prisma_1.default.course.findFirst({
            where: {
                id: courseId,
                isPublished: true
            },
            include: {
                level: true,
                modules: {
                    where: {
                        isPublished: true
                    },
                    orderBy: {
                        orderIndex: "asc"
                    },
                    include: {
                        lessons: {
                            where: {
                                isPublished: true
                            },
                            orderBy: {
                                orderIndex: "asc"
                            },
                            include: {
                                progresses: {
                                    where: {
                                        userId
                                    },
                                    select: {
                                        status: true,
                                        completedAt: true
                                    }
                                },
                                quizzes: {
                                    where: {
                                        isPublished: true
                                    },
                                    orderBy: {
                                        createdAt: "asc"
                                    },
                                    include: {
                                        attempts: {
                                            where: {
                                                userId,
                                                submittedAt: {
                                                    not: null
                                                }
                                            },
                                            select: {
                                                id: true,
                                                submittedAt: true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
    }
}
exports.default = new StudentLearningRepository();
