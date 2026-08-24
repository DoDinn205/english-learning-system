"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class VocabularyRepository {
    async findAll() {
        return Prisma_1.default.vocabulary.findMany({
            orderBy: {
                word: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.vocabulary.findUnique({
            where: {
                id
            }
        });
    }
    async findByLessonAndWord(lessonId, word) {
        return Prisma_1.default.vocabulary.findUnique({
            where: {
                lessonId_word: {
                    lessonId,
                    word
                }
            }
        });
    }
    async create(data) {
        return Prisma_1.default.vocabulary.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.vocabulary.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.vocabulary.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new VocabularyRepository();
