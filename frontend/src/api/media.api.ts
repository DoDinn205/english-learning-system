import api from "./axios";

export interface Media {
    id: string;
    fileName: string;
    fileUrl: string;
    mimeType: string;
    fileSize: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateMediaData {
    fileName: string;
    fileUrl: string;
    mimeType: string;
    fileSize: number;
}

export interface UpdateMediaData {
    fileName?: string;
    fileUrl?: string;
    mimeType?: string;
    fileSize?: number;
}

export const getMedia = async () => {
    const response = await api.get("/media");
    return response.data;
};

export const getMediaById = async (id: string) => {
    const response = await api.get(`/media/${id}`);
    return response.data;
};

export const createMedia = async (
    data: CreateMediaData
) => {
    const response = await api.post(
        "/media",
        data
    );

    return response.data;
};

export const updateMedia = async (
    id: string,
    data: UpdateMediaData
) => {
    const response = await api.put(
        `/media/${id}`,
        data
    );

    return response.data;
};

export const deleteMedia = async (id: string) => {
    const response = await api.delete(
        `/media/${id}`
    );

    return response.data;
};

export const uploadMedia = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await api.post(
        "/media/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );
    return response.data;
};