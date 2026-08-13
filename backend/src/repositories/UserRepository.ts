import prisma from "../config/Prisma";
import { UserData } from "../types/User";

class UserRepository {
    public async findAll() {
        return prisma.user.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.user.findUnique({
            where: {
                id
            }
        });
    }
    public async findByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email
            }
        });
    }
    public async create(data: UserData) {
        return prisma.user.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<UserData>
    ) {
        return prisma.user.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.user.delete({
            where: {
                id
            }
        });
    }
}

export default new UserRepository();
