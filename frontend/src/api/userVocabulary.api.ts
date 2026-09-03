import api from "./axios";

export interface UserVocabularyUser {
    id: string;
    fullName: string;
    email: string;
    status: string;
}

export interface UserVocabularyLesson {
    id: string;
    title: string;
    moduleId: string;
}

export interface UserVocabularyItem {
    id: string;
    lessonId: string;
    word: string;
    pronunciation?: string | null;
    meaning: string;
    example?: string | null;
    difficulty?: number;
    lesson: UserVocabularyLesson;
}

export interface UserVocabulary {
    id: string;
    userId: string;
    vocabularyId: string;
    status: string;
    reviewCount: number;
    nextReviewDate?: string | null;
    createdAt: string;
    updatedAt: string;
    user: UserVocabularyUser;
    vocabulary: UserVocabularyItem;
}

export const getUserVocabularies = async () => {
    const response = await api.get("/user-vocabularies");

    return response.data;
};

export const getMyVocabularies = async () => {
    const response = await api.get(
        "/user-vocabularies/my"
    );

    return response.data;
};

export const startVocabulary = async (
    vocabularyId: string
) => {
    const response = await api.post(
        `/user-vocabularies/${vocabularyId}/start`
    );

    return response.data;
};

export const masterVocabulary = async (
    vocabularyId: string
) => {
    const response = await api.post(
        `/user-vocabularies/${vocabularyId}/master`
    );

    return response.data;
};