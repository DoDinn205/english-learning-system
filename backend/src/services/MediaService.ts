import MediaRepository from "../repositories/MediaRepository";
import ApiError from "../common/ApiError";
import { MediaData } from "../types/Media";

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
}

export default new MediaService();