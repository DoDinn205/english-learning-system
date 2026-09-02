import api from "./axios";

export interface Vocabulary {
    id: string;
    lessonId: string;
    word: string;
    pronunciation?: string | null;
    meaning: string;
    example?: string | null;
    audioUrl?: string | null;
    imageId?: string | null;
    difficulty: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateVocabularyData {
    lessonId: string;
    word: string;
    pronunciation?: string | null;
    meaning: string;
    example?: string | null;
    audioUrl?: string | null;
    imageId?: string | null;
    difficulty?: number;
}

export interface UpdateVocabularyData {
    lessonId?: string;
    word?: string;
    pronunciation?: string | null;
    meaning?: string;
    example?: string | null;
    audioUrl?: string | null;
    imageId?: string | null;
    difficulty?: number;
}

export const getVocabularies = async () => {
    const response = await api.get("/vocabularies");
    return response.data;
};

export const getVocabularyById = async (
    id: string
) => {
    const response = await api.get(
        `/vocabularies/${id}`
    );
    return response.data;
};

export const createVocabulary = async (
    data: CreateVocabularyData
) => {
    const response = await api.post(
        "/vocabularies",
        data
    );
    return response.data;
};

export const updateVocabulary = async (
    id: string,
    data: UpdateVocabularyData
) => {
    const response = await api.put(
        `/vocabularies/${id}`,
        data
    );
    return response.data;
};

export const deleteVocabulary = async (
    id: string
) => {
    const response = await api.delete(
        `/vocabularies/${id}`
    );
    return response.data;
};