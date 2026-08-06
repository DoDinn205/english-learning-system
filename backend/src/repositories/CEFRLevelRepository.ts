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
    public async findByCode(code: string) {
        return prisma.cEFRLevel.findUnique({
            where: {
                code
            }
        });
    }
    public async create(
        data: {
            code: string;
            name: string;
            description: string;
        }
    ) {
        return prisma.cEFRLevel.create({
            data
        });
    }
    public async update(
        id:string,
        data:{
            code:string;
            name:string;
            description:string;
        }
    ){
        return prisma.cEFRLevel.update({
            where:{
                id
            },
            data
        });
    }
}

export default new CEFRLevelRepository();