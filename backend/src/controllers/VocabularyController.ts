import { Request, Response } from "express";
import { CreateVocabularyDto, UpdateVocabularyDto } from "../dtos/VocabularyDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import VocabularyService from "../services/VocabularyService";

class VocabularyController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const vocabularies = await VocabularyService.findAll();
            return ApiResponse.success(
                res,
                vocabularies,
                "Get Vocabularies successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Vocabulary id"
                );
            }
            const vocabulary = await VocabularyService.findById(id);
            return ApiResponse.success(
                res,
                vocabulary,
                "Get Vocabulary successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateVocabularyDto = req.body;
            const vocabulary = await VocabularyService.create(data);
            return ApiResponse.success(
                res,
                vocabulary,
                "Create Vocabulary successfully",
                201
            );
        }
    );
    public update = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Vocabulary id"
                );
            }
            const data: UpdateVocabularyDto = req.body;
            const vocabulary = await VocabularyService.update(id, data);
            return ApiResponse.success(
                res,
                vocabulary,
                "Update Vocabulary successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Vocabulary id"
                );
            }
            await VocabularyService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Vocabulary successfully"
            );
        }
    );
}

export default new VocabularyController();