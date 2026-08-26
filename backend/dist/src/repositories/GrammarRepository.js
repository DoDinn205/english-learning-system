"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class GrammarRepository {
    async findAll() {
        return Prisma_1.default.grammar.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.grammar.findUnique({
            where: {
                id
            }
        });
    }
    async create(data) {
        return Prisma_1.default.grammar.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.grammar.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.grammar.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new GrammarRepository();
