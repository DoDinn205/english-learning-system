export interface CreateMediaDto {
    fileName: string;
    fileUrl: string;
    mimeType: string;
    fileSize: number;
}
export interface UpdateMediaDto {
    fileName?: string;
    fileUrl?: string;
    mimeType?: string;
    fileSize?: number;
}