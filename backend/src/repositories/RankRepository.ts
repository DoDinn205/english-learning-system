import prisma from "../config/Prisma";
import { RankData } from "../types/Rank";

class RankRepository {
    public async findAll() {
        return prisma.rank.findMany({
            orderBy: {
                minXP: "asc"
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
    public async findOverlap(
        newMinXP: number,
        newMaxXP: number,
        excludeId?: string
    ) {
        return prisma.rank.findFirst({
            where: {
                maxXP: {
                    gte: newMinXP
                },
                minXP: {
                    lte: newMaxXP
                },
                ...(excludeId ? {
                    id: {
                        not: excludeId
                    }
                } : {})
            }
        });
    }
    public async findByXP(totalXP: number) {
        return prisma.rank.findFirst({
            where: {
                minXP: {
                    lte: totalXP
                },
                maxXP: {
                    gte: totalXP
                }
            }
        });
    }
}

export default new RankRepository();