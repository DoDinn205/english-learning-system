import prisma from "../config/Prisma";
import { VocabularyData } from "../types/Vocabulary";

class VocabularyRepository {
    public async findAll() {
        return prisma.vocabulary.findMany({
            orderBy: {
                word: "asc"
            }
        });
    }
    public async findById(id: string) {
        return prisma.vocabulary.findUnique({
            where: {
                id
            }
        });
    }
    public async findByLessonAndWord(
        lessonId: string,
        word: string
    ) {
        return prisma.vocabulary.findUnique({
            where: {
                lessonId_word: {
                    lessonId,
                    word
                }
            }
        });
    }
    public async create(data: VocabularyData) {
        return prisma.vocabulary.create({
            data
        });
    }
    public async update(
        id: string,
        data: Partial<VocabularyData>
    ) {
        return prisma.vocabulary.update({
            where: {
                id
            },
            data
        });
    }
    public async delete(id: string) {
        return prisma.vocabulary.delete({
            where: {
                id
            }
        });
    }
}

export default new VocabularyRepository();