"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CEFRLevelRepository_1 = __importDefault(require("../repositories/CEFRLevelRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class CEFRLevelService {
    async findAll() {
        const levels = await CEFRLevelRepository_1.default.findAll();
        return levels;
    }
    async findById(id) {
        const level = await CEFRLevelRepository_1.default.findById(id);
        if (!level) {
            throw new ApiError_1.default(404, "CEFR Level not found");
        }
        return level;
    }
    async create(data) {
        const existedLevel = await CEFRLevelRepository_1.default.findByCode(data.code);
        if (existedLevel) {
            throw new ApiError_1.default(409, "CEFR Level code already exists");
        }
        return await CEFRLevelRepository_1.default.create(data);
    }
    async update(id, data) {
        const existedLevel = await CEFRLevelRepository_1.default.findById(id);
        if (!existedLevel) {
            throw new ApiError_1.default(404, "CEFR Level not found");
        }
        if (data.code) {
            const levelWithSameCode = await CEFRLevelRepository_1.default.findByCode(data.code);
            if (levelWithSameCode && levelWithSameCode.id !== existedLevel.id) {
                throw new ApiError_1.default(409, "CEFR Level code already exists");
            }
        }
        return await CEFRLevelRepository_1.default.update(id, data);
    }
    async delete(id) {
        const existedLevel = await CEFRLevelRepository_1.default.findById(id);
        if (!existedLevel) {
            throw new ApiError_1.default(404, "CEFR Level not found");
        }
        const hasCourses = await CEFRLevelRepository_1.default.hasCourses(id);
        if (hasCourses) {
            throw new ApiError_1.default(409, "Cannot delete CEFR Level because it is being used by courses");
        }
        return await CEFRLevelRepository_1.default.delete(id);
    }
}
exports.default = new CEFRLevelService();
