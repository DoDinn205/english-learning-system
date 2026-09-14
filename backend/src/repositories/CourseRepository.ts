import prisma from "../config/Prisma";
import { CourseData } from "../types/Course";

class CourseRepository {
    public async findAll() {
        return prisma.course.findMany({
            include: {
                thumbnail: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.course.findUnique({
            where: {
                id
            },
            include: {
                thumbnail: true
            }
        });
    }
    public async findByCode(code: string) {
        return prisma.course.findUnique({
            where: {
                code
            }
        });
    }
    public async findBySlug(slug: string) {
        return prisma.course.findUnique({
            where: {
                slug
            }
        });
    }
    public async create(data: CourseData) {
        return prisma.course.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<CourseData>
    ) {
        return prisma.course.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.course.delete({
            where: {
                id
            }
        });
    }
}
export default new CourseRepository();