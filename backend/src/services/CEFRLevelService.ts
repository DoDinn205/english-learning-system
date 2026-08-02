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
}

export default new CEFRLevelService();