import prisma from "../config/Prisma";
import { RoleData } from "../types/Role";

class RoleRepository {
    public async findAll() {
        return prisma.role.findMany({
            orderBy: {
                name: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.role.findUnique({
            where: {
                id
            }
        });
    }
    public async findByName(name: string) {
        return prisma.role.findUnique({
            where: {
                name
            }
        });
    }
    public async isRoleInUse(id: string) {
        const count = await prisma.user.count({
            where: {
                roleId: id
            }
        });
        return count > 0;
    }
    public async create(data: RoleData) {
        return prisma.role.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<RoleData>
    ) {
        return prisma.role.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.role.delete({
            where: {
                id
            }
        });
    }
}

export default new RoleRepository();