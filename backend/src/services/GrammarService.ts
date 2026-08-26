import GrammarRepository from "../repositories/GrammarRepository";
import LessonRepository from "../repositories/LessonRepository";
import MediaRepository from "../repositories/MediaRepository";
import ApiError from "../common/ApiError";
import { GrammarData } from "../types/Grammar";

class GrammarService {
    public async findAll() {
        const grammars = await GrammarRepository.findAll();
        return grammars;
    }
    public async findById(id: string) {
        const grammar = await GrammarRepository.findById(id);
        if (!grammar) {
            throw new ApiError(
                404,
                "Grammar not found"
            );
        }
        return grammar;
    }
    public async create(data: GrammarData) {
        const existedLesson = await LessonRepository.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError(
                    404,
                    "Media not found"
                );
            }
        }
        return await GrammarRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<GrammarData>
    ) {
        const existedGrammar = await GrammarRepository.findById(id);
        if (!existedGrammar) {
            throw new ApiError(
                404,
                "Grammar not found"
            );
        }
        if (data.lessonId) {
            const existedLesson = await LessonRepository.findById(data.lessonId);
            if (!existedLesson) {
                throw new ApiError(
                    404,
                    "Lesson not found"
                );
            }
        }
        if (data.imageId) {
            const existedMedia = await MediaRepository.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError(
                    404,
                    "Media not found"
                );
            }
        }
        return await GrammarRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedGrammar = await GrammarRepository.findById(id);
        if (!existedGrammar) {
            throw new ApiError(
                404,
                "Grammar not found"
            );
        }
        return await GrammarRepository.delete(id);
    }
}

export default new GrammarService();