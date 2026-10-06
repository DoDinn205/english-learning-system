import MediaRepository from "../repositories/MediaRepository";
import ApiError from "../common/ApiError";
import { MediaData } from "../types/Media";
import fs from "fs/promises";
import cloudinary from "../config/Cloudinary";

class MediaService {
    public async findAll() {
        const medias = await MediaRepository.findAll();
        return medias;
    }
    public async findById(id: string) {
        const media = await MediaRepository.findById(id);
        if (!media) {
            throw new ApiError(
                404,
                "Media not found"
            );
        }
        return media;
    }
    public async create(data: MediaData) {
        return await MediaRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<MediaData>
    ) {
        const existedMedia = await MediaRepository.findById(id);
        if (!existedMedia) {
            throw new ApiError(
                404,
                "Media not found"
            );
        }
        return await MediaRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedMedia = await MediaRepository.findById(id);
        if (!existedMedia) {
            throw new ApiError(
                404,
                "Media not found"
            );
        }
        const isUsed = await MediaRepository.isUsed(id);
        if (isUsed) {
            throw new ApiError(
                409,
                "Cannot delete media because it is being used"
            );
        }
        return await MediaRepository.delete(id);
    }
    public async upload(
        file: Express.Multer.File
    ) {
        if (!file) {
            throw new ApiError(
                400,
                "Image file is required"
            );
        }
        try {
            const result = await cloudinary.uploader.upload(file.path, {
                folder: "english-learning/media",
                resource_type: "auto"
            });
            const media = await MediaRepository.create({
                fileName: file.originalname,
                fileUrl: result.secure_url,
                mimeType: file.mimetype,
                fileSize: file.size
            });
            await fs.unlink(file.path);
            return media;
        } catch (error) {
            try {
                await fs.unlink(file.path);
            } catch {
            }
            throw new ApiError(
                500,
                "Failed to upload image"
            );
        }
    }
}

export default new MediaService();