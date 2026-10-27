"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
const promises_1 = __importDefault(require("fs/promises"));
const Cloudinary_1 = __importDefault(require("../config/Cloudinary"));
class MediaService {
    async findAll() {
        const medias = await MediaRepository_1.default.findAll();
        return medias;
    }
    async findById(id) {
        const media = await MediaRepository_1.default.findById(id);
        if (!media) {
            throw new ApiError_1.default(404, "Media not found");
        }
        return media;
    }
    async create(data) {
        return await MediaRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedMedia = await MediaRepository_1.default.findById(id);
        if (!existedMedia) {
            throw new ApiError_1.default(404, "Media not found");
        }
        return await MediaRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedMedia = await MediaRepository_1.default.findById(id);
        if (!existedMedia) {
            throw new ApiError_1.default(404, "Media not found");
        }
        const isUsed = await MediaRepository_1.default.isUsed(id);
        if (isUsed) {
            throw new ApiError_1.default(409, "Cannot delete media because it is being used");
        }
        return await MediaRepository_1.default.delete(id);
    }
    async upload(file) {
        if (!file) {
            throw new ApiError_1.default(400, "Image file is required");
        }
        try {
            const result = await Cloudinary_1.default.uploader.upload(file.path, {
                folder: "english-learning/media",
                resource_type: "auto"
            });
            const media = await MediaRepository_1.default.create({
                fileName: file.originalname,
                fileUrl: result.secure_url,
                mimeType: file.mimetype,
                fileSize: file.size
            });
            await promises_1.default.unlink(file.path);
            return media;
        }
        catch (error) {
            try {
                await promises_1.default.unlink(file.path);
            }
            catch {
            }
            throw new ApiError_1.default(500, "Failed to upload image");
        }
    }
}
exports.default = new MediaService();
