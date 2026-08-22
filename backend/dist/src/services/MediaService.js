"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MediaRepository_1 = __importDefault(require("../repositories/MediaRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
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
        return await MediaRepository_1.default.delete(id);
    }
}
exports.default = new MediaService();
