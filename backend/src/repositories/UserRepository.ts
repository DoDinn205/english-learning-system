import prisma from "../config/Prisma";
import { UserData } from "../types/User";

class UserRepository {
    public async findAll() {
        return prisma.user.findMany({
            orderBy: {
                createdAt: "desc"
            },
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
        });
    }
    public async findById(id: string) {
        return prisma.user.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
        });
    }
    public async findByIdWithPassword(id: string) {
        return prisma.user.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                password: true
            }
        });
    }
    public async findByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email
            },
            include: {
                role: true,
                avatar: {
                    select: {
                        fileUrl: true
                    }
                }
            }
        });
    }
    public async create(data: UserData) {
        return prisma.user.create({
            data,
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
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
            data,
            select: {
                id: true,
                roleId: true,
                rankId: true,
                avatarMediaId: true,
                fullName: true,
                email: true,
                totalXP: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                avatar: {
                    select: {
                        id: true,
                        fileName: true,
                        fileUrl: true,
                        mimeType: true,
                        fileSize: true
                    }
                }
            }
        });
    }
    public async updateRank(
        userId: string,
        rankId: string | null
    ) {
        return prisma.user.update({
            where: {
                id: userId
            },
            data: {
                rankId
            },
            select: {
                id: true,
                rankId: true,
                totalXP: true
            }
        });
    }
    public async deactivate(id: string) {
        return prisma.user.update({
            where: {
                id
            },
            data: {
                status: "INACTIVE"
            },
            select: {
                id: true,
                fullName: true,
                email: true,
                status: true
            }
        });
    }
}

export default new UserRepository();
