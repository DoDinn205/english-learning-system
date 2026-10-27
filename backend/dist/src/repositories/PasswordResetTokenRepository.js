"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class PasswordResetTokenRepository {
    async create(userId, otp, expiresAt) {
        return Prisma_1.default.passwordResetToken.create({
            data: {
                userId,
                otp,
                expiresAt
            }
        });
    }
    async findValidToken(userId, otp) {
        return Prisma_1.default.passwordResetToken.findFirst({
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
    async deleteByUserId(userId) {
        return Prisma_1.default.passwordResetToken.deleteMany({
            where: {
                userId
            }
        });
    }
}
exports.default = new PasswordResetTokenRepository();
