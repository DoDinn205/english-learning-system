import prisma from "../config/Prisma";

class PasswordResetTokenRepository {
    public async create(
        userId: string,
        otp: string,
        expiresAt: Date
    ) {
        return prisma.passwordResetToken.create({
            data: {
                userId,
                otp,
                expiresAt
            }
        });
    }
    public async findValidToken(
        userId: string,
        otp: string
    ) {
        return prisma.passwordResetToken.findFirst({
            where: {
                userId,
                otp,
                expiresAt: {
                    gt: new Date()
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    public async deleteByUserId(userId: string) {
        return prisma.passwordResetToken.deleteMany({
            where: {
                userId
            }
        });
    }
}

export default new PasswordResetTokenRepository();