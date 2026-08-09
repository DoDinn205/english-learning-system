import prisma from "../config/Prisma";
import { RankData } from "../types/Rank";

class RankRepository {
    public async findAll() {
        return prisma.rank.findMany({
            orderBy: {
                name: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.rank.findUnique({
            where: {
                id
            }
        });
    }
    public async findByName(name: string) {
        return prisma.rank.findUnique({
            where: {
                name
            }
        });
    }
    public async create(data: RankData) {
        return prisma.rank.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<RankData>
    ) {
        return prisma.rank.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.rank.delete({
            where: {
                id
            }
        });
    }
}

export default new RankRepository();