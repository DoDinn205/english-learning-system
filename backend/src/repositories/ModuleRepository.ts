import prisma from "../config/Prisma";
import { ModuleData } from "../types/Module";

class ModuleRepository {
    public async findAll() {
        return prisma.module.findMany({
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.module.findUnique({
            where: {
                id
            }
        });
    }
    public async create(data: ModuleData) {
        return prisma.module.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<ModuleData>
    ) {
        return prisma.module.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.module.delete({
            where: {
                id
            }
        });
    }
}

export default new ModuleRepository();