"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const RankRepository_1 = __importDefault(require("../repositories/RankRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class RankService {
    async findAll() {
        const ranks = await RankRepository_1.default.findAll();
        return ranks;
    }
    async findById(id) {
        const rank = await RankRepository_1.default.findById(id);
        if (!rank) {
            throw new ApiError_1.default(404, "Rank not found");
        }
        return rank;
    }
    async create(data) {
        const existedRank = await RankRepository_1.default.findByName(data.name);
        if (existedRank) {
            throw new ApiError_1.default(409, "Rank name already exists");
        }
        if (data.minXP >= data.maxXP) {
            throw new ApiError_1.default(400, "minXP must be smaller than maxXP");
        }
        const rankWithOverlap = await RankRepository_1.default.findOverlap(data.minXP, data.maxXP);
        if (rankWithOverlap) {
            throw new ApiError_1.default(409, "Rank XP range overlaps with an existing rank");
        }
        return await RankRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedRank = await RankRepository_1.default.findById(id);
        if (!existedRank) {
            throw new ApiError_1.default(404, "Rank not found");
        }
        if (data.name) {
            const rankWithSameName = await RankRepository_1.default.findByName(data.name);
            if (rankWithSameName && rankWithSameName.id !== existedRank.id) {
                throw new ApiError_1.default(409, "Rank name already exists");
            }
        }
        const finalMinXP = data.minXP ?? existedRank.minXP;
        const finalMaxXP = data.maxXP ?? existedRank.maxXP;
        if (finalMinXP >= finalMaxXP) {
            throw new ApiError_1.default(400, "minXP must be smaller than maxXP");
        }
        const rankWithOverlap = await RankRepository_1.default.findOverlap(finalMinXP, finalMaxXP, id);
        if (rankWithOverlap) {
            throw new ApiError_1.default(409, "Rank XP range overlaps with an existing rank");
        }
        return await RankRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedRank = await RankRepository_1.default.findById(id);
        if (!existedRank) {
            throw new ApiError_1.default(404, "Rank not found");
        }
        return await RankRepository_1.default.delete(id);
    }
}
exports.default = new RankService();
