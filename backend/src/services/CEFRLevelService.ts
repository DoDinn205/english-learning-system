import CEFRLevelRepository from "../repositories/CEFRLevelRepository";
import ApiError from "../common/ApiError";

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
    public async create(
        data: {
            code: string;
            name: string;
            description: string;
        }
    ) {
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
        data: {
            code: string;
            name: string;
            description: string;
        }
    ) {
        const existedLevel = await CEFRLevelRepository.findById(id);
        if (!existedLevel) {
            throw new ApiError(
                404,
                "CEFR Level not found"
            );
        }
        const levelWithSameCode = await CEFRLevelRepository.findByCode(data.code);
        if (levelWithSameCode && levelWithSameCode.id !== existedLevel.id) {
            throw new ApiError(
                409,
                "CEFR Level code already exists"
            );
        }
        return await CEFRLevelRepository.update(id, data);
    }
}

export default new CEFRLevelService();