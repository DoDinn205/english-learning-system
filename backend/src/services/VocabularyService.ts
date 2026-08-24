import VocabularyRepository from "../repositories/VocabularyRepository";
import LessonRepository from "../repositories/LessonRepository";
import MediaRepository from "../repositories/MediaRepository";
import ApiError from "../common/ApiError";
import { VocabularyData } from "../types/Vocabulary";

class VocabularyService {
    public async findAll() {
        const vocabularies = await VocabularyRepository.findAll();
        return vocabularies;
    }
    public async findById(id: string) {
        const vocabulary = await VocabularyRepository.findById(id);
        if (!vocabulary) {
            throw new ApiError(
                404,
                "Vocabulary not found"
            );
        }
        return vocabulary;
    }
    public async create(data: VocabularyData) {
        const existedLesson = await LessonRepository.findById(data.lessonId);
        if (!existedLesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        const existedVocabulary = await VocabularyRepository.findByLessonAndWord(
            data.lessonId,
            data.word
        );
        if (existedVocabulary) {
            throw new ApiError(
                409,
                "Vocabulary already exists in this lesson"
            );
        }
        if (data.imageId) {
            const existedMedia =
                await MediaRepository.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError(
                    404,
                    "Media not found"
                );
            }
        }
        return await VocabularyRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<VocabularyData>
    ) {
        const existedVocabulary = await VocabularyRepository.findById(id);
        if (!existedVocabulary) {
            throw new ApiError(
                404,
                "Vocabulary not found"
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
        if (data.lessonId || data.word) {
            const lessonId = data.lessonId ?? existedVocabulary.lessonId;
            const word = data.word ?? existedVocabulary.word;
            const vocabularyWithSameWord = await VocabularyRepository.findByLessonAndWord(lessonId, word);
            if (vocabularyWithSameWord && vocabularyWithSameWord.id !== existedVocabulary.id) {
                throw new ApiError(
                    409,
                    "Vocabulary already exists in this lesson"
                );
            }
        }
        if (data.imageId) {
            const existedMedia =
                await MediaRepository.findById(data.imageId);
            if (!existedMedia) {
                throw new ApiError(
                    404,
                    "Media not found"
                );
            }
        }
        return await VocabularyRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedVocabulary = await VocabularyRepository.findById(id);
        if (!existedVocabulary) {
            throw new ApiError(
                404,
                "Vocabulary not found"
            );
        }
        return await VocabularyRepository.delete(id);
    }
}

export default new VocabularyService();