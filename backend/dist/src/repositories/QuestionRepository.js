"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class QuestionRepository {
    async findAll() {
        return Prisma_1.default.question.findMany({
            orderBy: [
                {
                    quizId: "asc"
                },
                {
                    orderIndex: "asc"
                }
            ]
        });
    }
    async findById(id) {
        return Prisma_1.default.question.findUnique({
            where: {
                id
            }
        });
    }
    async findByQuizAndOrderIndex(quizId, orderIndex) {
        return Prisma_1.default.question.findUnique({
            where: {
                quizId_orderIndex: {
                    quizId,
                    orderIndex
                }
            }
        });
    }
    async findByQuizId(quizId) {
        return Prisma_1.default.question.findMany({
            where: {
                quizId
            },
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    async create(data) {
        return Prisma_1.default.question.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.question.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.question.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new QuestionRepository();
