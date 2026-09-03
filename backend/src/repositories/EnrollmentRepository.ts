import prisma from "../config/Prisma";
import { EnrollmentData } from "../types/Enrollment";

class EnrollmentRepository {
    public async findAll() {
        return prisma.enrollment.findMany({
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
    public async findById(id: string) {
        return prisma.enrollment.findUnique({
            where: {
                id
            }
        });
    }
    public async findByUserAndCourse(
        userId: string,
        courseId: string
    ) {
        return prisma.enrollment.findUnique({
            where: {
                userId_courseId: {
                    userId,
                    courseId
                }
            }
        });
    }
    public async create(data: EnrollmentData) {
        return prisma.enrollment.create({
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
    public async findAllByUser(userId: string) {
        return prisma.enrollment.findMany({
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
    public async deleteById(id: string) {
        return prisma.enrollment.delete({
            where: {
                id
            }
        });
    }
    public async delete(
        userId: string,
        courseId: string
    ) {
        return prisma.enrollment.delete({
            where: {
                userId_courseId: {
                    userId,
                    courseId
                }
            }
        });
    }
}

export default new EnrollmentRepository();