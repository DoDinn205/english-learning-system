"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class AnswerRepository {
    async findAll() {
        return Prisma_1.default.answer.findMany({
            orderBy: [
                {
                    questionId: "asc"
                },
                {
                    orderIndex: "asc"
                }
            ]
        });
    }
    async findById(id) {
        return Prisma_1.default.answer.findUnique({
            where: {
                id
            }
        });
    }
    async findByQuestionId(questionId) {
        return Prisma_1.default.answer.findMany({
            where: {
                questionId
            },
            orderBy: {
                orderIndex: "asc"
            }
        });
    }
    async findByQuestionAndOrderIndex(questionId, orderIndex) {
        return Prisma_1.default.answer.findUnique({
            where: {
                questionId_orderIndex: {
                    questionId,
                    orderIndex
                }
            }
        });
    }
    async create(data) {
        return Prisma_1.default.answer.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.answer.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.answer.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new AnswerRepository();
