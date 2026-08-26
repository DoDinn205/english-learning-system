import prisma from "../config/Prisma";
import { GrammarData } from "../types/Grammar";

class GrammarRepository {
    public async findAll() {
        return prisma.grammar.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.grammar.findUnique({
            where: {
                id
            }
        });
    }
    public async create(data: GrammarData) {
        return prisma.grammar.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<GrammarData>
    ) {
        return prisma.grammar.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.grammar.delete({
            where: {
                id
            }
        });
    }
}

export default new GrammarRepository();