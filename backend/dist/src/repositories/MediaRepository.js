"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Prisma_1 = __importDefault(require("../config/Prisma"));
class MediaRepository {
    async findAll() {
        return Prisma_1.default.media.findMany({
            orderBy: {
                fileName: "asc"
            }
        });
    }
    async findById(id) {
        return Prisma_1.default.media.findUnique({
            where: {
                id
            }
        });
    }
    async isUsed(id) {
        const [courseCount, grammarCount, vocabularyCount, userCount] = await Promise.all([
            Prisma_1.default.course.count({
                where: {
                    thumbnailId: id
                }
            }),
            Prisma_1.default.grammar.count({
                where: {
                    imageId: id
                }
            }),
            Prisma_1.default.vocabulary.count({
                where: {
                    imageId: id
                }
            }),
            Prisma_1.default.user.count({
                where: {
                    avatarMediaId: id
                }
            })
        ]);
        return (courseCount > 0 ||
            grammarCount > 0 ||
            vocabularyCount > 0 ||
            userCount > 0);
    }
    async create(data) {
        return Prisma_1.default.media.create({
            data
        });
    }
    async update(id, data) {
        return Prisma_1.default.media.update({
            where: {
                id
            },
            data
        });
    }
    async delete(id) {
        return Prisma_1.default.media.delete({
            where: {
                id
            }
        });
    }
}
exports.default = new MediaRepository();
