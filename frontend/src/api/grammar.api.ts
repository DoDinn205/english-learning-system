import api from "./axios";

export interface Grammar {
    id: string;
    lessonId: string;
    title: string;
    explanation: string;
    example: string | null;
    imageId: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface CreateGrammarData {
    lessonId: string;
    title: string;
    explanation: string;
    example?: string | null;
    imageId?: string | null;
}

export interface UpdateGrammarData {
    lessonId?: string;
    title?: string;
    explanation?: string;
    example?: string | null;
    imageId?: string | null;
}

export const getGrammars = async () => {
    const response = await api.get("/grammars");
    return response.data;
};

export const getGrammarById = async (id: string) => {
    const response = await api.get(`/grammars/${id}`);
    return response.data;
};

export const createGrammar = async (
    data: CreateGrammarData
) => {
    const response = await api.post(
        "/grammars",
        data
    );
    return response.data;
};

export const updateGrammar = async (
    id: string,
    data: UpdateGrammarData
) => {
    const response = await api.put(
        `/grammars/${id}`,
        data
    );
    return response.data;
};

export const deleteGrammar = async (id: string) => {
    const response = await api.delete(
        `/grammars/${id}`
    );
    return response.data;
};