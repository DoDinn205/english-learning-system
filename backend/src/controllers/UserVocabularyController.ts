import { Request, Response } from "express";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import UserVocabularyService from "../services/UserVocabularyService";

class UserVocabularyController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const userVocabularies =
                await UserVocabularyService.findAll();
            return ApiResponse.success(
                res,
                userVocabularies,
                "Get all user vocabularies successfully"
            );
        }
    );
    public start = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const vocabularyId = req.params.vocabularyId;
            if (Array.isArray(vocabularyId)) {
                throw new ApiError(
                    400,
                    "Invalid vocabulary id"
                );
            }
            const userVocabulary = await UserVocabularyService.start(
                req.user.userId,
                vocabularyId
            );
            return ApiResponse.success(
                res,
                userVocabulary,
                "Start vocabulary successfully"
            );
        }
    );
    public master = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const vocabularyId = req.params.vocabularyId;
            if (Array.isArray(vocabularyId)) {
                throw new ApiError(
                    400,
                    "Invalid vocabulary id"
                );
            }
            const userVocabulary = await UserVocabularyService.master(
                req.user.userId,
                vocabularyId
            );
            return ApiResponse.success(
                res,
                userVocabulary,
                "Master vocabulary successfully"
            );
        }
    );
    public getMyVocabularies = AsyncHandler(
        async (req: Request, res: Response) => {
            if (!req.user) {
                throw new ApiError(
                    401,
                    "Unauthorized"
                );
            }
            const vocabularies = await UserVocabularyService.getMyVocabularies(req.user.userId);
            return ApiResponse.success(
                res,
                vocabularies,
                "Get user vocabularies successfully"
            );
        }
    );
}

export default new UserVocabularyController();
