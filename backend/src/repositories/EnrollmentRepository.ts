import prisma from "../config/Prisma";
import { EnrollmentData } from "../types/Enrollment";

class EnrollmentRepository {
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