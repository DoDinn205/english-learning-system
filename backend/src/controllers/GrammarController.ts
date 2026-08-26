import { Request, Response } from "express";
import { CreateGrammarDto, UpdateGrammarDto } from "../dtos/GrammarDto";

import AsyncHandler from "../utils/AsyncHandler";
import ApiResponse from "../common/ApiResponse";
import ApiError from "../common/ApiError";

import GrammarService from "../services/GrammarService";

class GrammarController {
    public getAll = AsyncHandler(
        async (req: Request, res: Response) => {
            const grammars = await GrammarService.findAll();
            return ApiResponse.success(
                res,
                grammars,
                "Get Grammars successfully"
            );
        }
    );
    public getById = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Grammar id"
                );
            }
            const grammar = await GrammarService.findById(id);
            return ApiResponse.success(
                res,
                grammar,
                "Get Grammar successfully"
            );
        }
    );
    public create = AsyncHandler(
        async (req: Request, res: Response) => {
            const data: CreateGrammarDto = req.body;
            const grammar = await GrammarService.create(data);
            return ApiResponse.success(
                res,
                grammar,
                "Create Grammar successfully",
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
                    "Invalid Grammar id"
                );
            }
            const data: UpdateGrammarDto = req.body;
            const grammar = await GrammarService.update(id, data);
            return ApiResponse.success(
                res,
                grammar,
                "Update Grammar successfully"
            );
        }
    );
    public delete = AsyncHandler(
        async (req: Request, res: Response) => {
            const id = req.params.id;
            if (Array.isArray(id)) {
                throw new ApiError(
                    400,
                    "Invalid Grammar id"
                );
            }
            await GrammarService.delete(id);
            return ApiResponse.success(
                res,
                null,
                "Delete Grammar successfully"
            );
        }
    );
}

export default new GrammarController();