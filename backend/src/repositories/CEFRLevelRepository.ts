import prisma from "../config/Prisma";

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
}

export default new CEFRLevelRepository();