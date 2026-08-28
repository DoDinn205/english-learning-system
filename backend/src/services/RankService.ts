import RankRepository from "../repositories/RankRepository";
import ApiError from "../common/ApiError";
import { RankData } from "../types/Rank";

class RankService {
    public async findAll() {
        const ranks = await RankRepository.findAll();
        return ranks;
    }
    public async findById(id: string) {
        const rank = await RankRepository.findById(id);
        if (!rank) {
            throw new ApiError(
                404,
                "Rank not found"
            );
        }
        return rank;
    }
    public async create(data: RankData) {
        const existedRank = await RankRepository.findByName(data.name);
        if (existedRank) {
            throw new ApiError(
                409,
                "Rank name already exists"
            );
        }
        if (data.minXP >= data.maxXP) {
            throw new ApiError(
                400,
                "minXP must be smaller than maxXP"
            );
        }
        const rankWithOverlap = await RankRepository.findOverlap(
            data.minXP,
            data.maxXP
        );
        if (rankWithOverlap) {
            throw new ApiError(
                409,
                "Rank XP range overlaps with an existing rank"
            );
        }
        return await RankRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<RankData>
    ) {
        const existedRank = await RankRepository.findById(id);
        if (!existedRank) {
            throw new ApiError(
                404,
                "Rank not found"
            );
        }
        if (data.name) {
            const rankWithSameName = await RankRepository.findByName(data.name);
            if (rankWithSameName && rankWithSameName.id !== existedRank.id) {
                throw new ApiError(
                    409,
                    "Rank name already exists"
                );
            }
        }
        const finalMinXP = data.minXP ?? existedRank.minXP;
        const finalMaxXP = data.maxXP ?? existedRank.maxXP;
        if (finalMinXP >= finalMaxXP) {
            throw new ApiError(
                400,
                "minXP must be smaller than maxXP"
            );
        }
        const rankWithOverlap = await RankRepository.findOverlap(
            finalMinXP,
            finalMaxXP,
            id
        );
        if (rankWithOverlap) {
            throw new ApiError(
                409,
                "Rank XP range overlaps with an existing rank"
            );
        }
        return await RankRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedRank = await RankRepository.findById(id);
        if (!existedRank) {
            throw new ApiError(
                404,
                "Rank not found"
            );
        }
        return await RankRepository.delete(id);
    }
}

export default new RankService(); 