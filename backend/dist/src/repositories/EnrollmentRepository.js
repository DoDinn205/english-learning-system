"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class EnrollmentRepository {
    async findAll() {
        return Prisma_1.default.enrollment.findMany({
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                course: {
                    select: {
                        id: true,
                        code: true,
                        title: true,
                        slug: true,
                        isPublished: true
                    }
                }
            },
            orderBy: {
                enrolledAt: "desc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.enrollment.findUnique({
            where: {
                id
            }
        });
    }
    async findByUserAndCourse(userId, courseId) {
        return Prisma_1.default.enrollment.findUnique({
            where: {
                userId_courseId: {
                    userId,
                    courseId
                }
            }
        });
    }
    async create(data) {
        return Prisma_1.default.enrollment.create({
            data: {
                userId: data.userId,
                courseId: data.courseId
            },
            include: {
                user: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true,
                        status: true
                    }
                },
                course: {
                    select: {
                        id: true,
                        code: true,
                        title: true,
                        slug: true,
                        isPublished: true
                    }
                }
            }
        });
    }
    async findAllByUser(userId) {
        return Prisma_1.default.enrollment.findMany({
            where: {
                userId
            },
            include: {
                course: {
                    include: {
                        level: true,
                        thumbnail: true
                    }
                }
            },
            orderBy: {
                enrolledAt: "desc"
            }
        });
    }
    async deleteById(id) {
        return Prisma_1.default.enrollment.delete({
            where: {
                id
            }
        });
    }
    async delete(userId, courseId) {
        return Prisma_1.default.enrollment.delete({
            where: {
                userId_courseId: {
                    userId,
                    courseId
                }
            }
        });
    }
}
exports.default = new EnrollmentRepository();
