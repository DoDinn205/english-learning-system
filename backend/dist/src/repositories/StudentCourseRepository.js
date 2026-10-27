"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class StudentCourseRepository {
    async findCoursesByStudentId(userId) {
        return Prisma_1.default.enrollment.findMany({
            where: {
                userId,
                course: {
                    isPublished: true
                }
            },
            orderBy: {
                enrolledAt: "desc"
            },
            include: {
                course: {
                    include: {
                        level: true,
                        thumbnail: true,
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
    async findCourseByIdAndStudentId(courseId, userId) {
        return Prisma_1.default.enrollment.findFirst({
            where: {
                userId,
                courseId,
                course: {
                    isPublished: true
                }
            },
            include: {
                course: {
                    include: {
                        level: true,
                        thumbnail: true,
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
exports.default = new StudentCourseRepository();
