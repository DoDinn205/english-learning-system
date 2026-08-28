import CEFRLevelRepository from "../repositories/CEFRLevelRepository";
import ApiError from "../common/ApiError";
import { CEFRLevelData } from "../types/CEFRLevel";

class CEFRLevelService {
    public async findAll() {
        const levels = await CEFRLevelRepository.findAll();
        return levels;
    }
    public async findById(id: string) {
        const level = await CEFRLevelRepository.findById(id);
        if (!level) {
            throw new ApiError(
                404,
                "CEFR Level not found"
            );
        }
        return level;
    }
    public async create(data: CEFRLevelData) {
        const existedLevel = await CEFRLevelRepository.findByCode(data.code);
        if (existedLevel) {
            throw new ApiError(
                409,
                "CEFR Level code already exists"
            );
        }
        return await CEFRLevelRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<CEFRLevelData>
    ) {
        const existedLevel = await CEFRLevelRepository.findById(id);
        if (!existedLevel) {
            throw new ApiError(
                404,
                "CEFR Level not found"
            );
        }
        if (data.code) {
            const levelWithSameCode = await CEFRLevelRepository.findByCode(data.code);
            if (levelWithSameCode && levelWithSameCode.id !== existedLevel.id) {
                throw new ApiError(
                    409,
                    "CEFR Level code already exists"
                );
            }
        }
        return await CEFRLevelRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedLevel = await CEFRLevelRepository.findById(id);
        if (!existedLevel) {
            throw new ApiError(
                404,
                "CEFR Level not found"
            );
        }
        const hasCourses = await CEFRLevelRepository.hasCourses(id);
        if (hasCourses) {
            throw new ApiError(
                409,
                "Cannot delete CEFR Level because it is being used by courses"
            );
        }
        return await CEFRLevelRepository.delete(id);
    }
}

export default new CEFRLevelService();