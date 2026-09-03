import UserVocabularyRepository from "../repositories/UserVocabularyRepository";
import VocabularyRepository from "../repositories/VocabularyRepository";
import ApiError from "../common/ApiError";

class UserVocabularyService {
    public async findAll() {
        return await UserVocabularyRepository.findAll();
    }
    public async start(
        userId: string,
        vocabularyId: string
    ) {
        const vocabulary = await VocabularyRepository.findById(vocabularyId);
        if (!vocabulary) {
            throw new ApiError(
                404,
                "Vocabulary not found"
            );
        }
        const userVocabulary = await UserVocabularyRepository.findByUserAndVocabulary(userId, vocabularyId);
        if (!userVocabulary) {
            return await UserVocabularyRepository.create(userId, vocabularyId);
        }
        if (userVocabulary.status === "MASTERED") {
            throw new ApiError(
                409,
                "Vocabulary has already been mastered"
            );
        }
        if (userVocabulary.status === "LEARNING") {
            return userVocabulary;
        }
        return await UserVocabularyRepository.start(userId, vocabularyId);
    }
    public async master(
        userId: string,
        vocabularyId: string
    ) {
        const vocabulary = await VocabularyRepository.findById(vocabularyId);
        if (!vocabulary) {
            throw new ApiError(
                404,
                "Vocabulary not found"
            );
        }
        let userVocabulary = await UserVocabularyRepository.findByUserAndVocabulary(userId, vocabularyId);
        if (!userVocabulary) {
            userVocabulary = await UserVocabularyRepository.create(userId, vocabularyId);
        }
        if (userVocabulary.status === "MASTERED") {
            throw new ApiError(
                409,
                "Vocabulary has already been mastered"
            );
        }
        return await UserVocabularyRepository.master(userId, vocabularyId);
    }
    public async getMyVocabularies(userId: string) {
        return await UserVocabularyRepository.findAllByUser(userId);
    }
}

export default new UserVocabularyService();