import prisma from "../config/Prisma";
import { CEFRLevelData } from "../types/CEFRLevel";

class CEFRLevelRepository {
    public async findAll() {
        return prisma.cEFRLevel.findMany({
            orderBy: {
                code: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.cEFRLevel.findUnique({
            where: {
                id
            }
        });
    }
    public async findByCode(code: string) {
        return prisma.cEFRLevel.findUnique({
            where: {
                code
            }
        });
    }
    public async hasCourses(levelId: string) {
        const count = await prisma.course.count({
            where: {
                levelId
            }
        });
        return count > 0;
    }
    public async create(data: CEFRLevelData) {
        return prisma.cEFRLevel.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<CEFRLevelData>
    ) {
        return prisma.cEFRLevel.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.cEFRLevel.delete({
            where: {
                id
            }
        });
    }
}


export default new CEFRLevelRepository();