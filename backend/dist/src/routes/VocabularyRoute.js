"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const VocabularyValidation_1 = require("../validations/VocabularyValidation");
const VocabularyController_1 = __importDefault(require("../controllers/VocabularyController"));
const vocabularyRouter = (0, express_1.Router)();
vocabularyRouter.get("/", VocabularyController_1.default.getAll);
vocabularyRouter.get("/:id", VocabularyController_1.default.getById);
vocabularyRouter.post("/", (0, ValidationMiddleware_1.default)(VocabularyValidation_1.createVocabularySchema), VocabularyController_1.default.create);
vocabularyRouter.put("/:id", (0, ValidationMiddleware_1.default)(VocabularyValidation_1.updateVocabularySchema), VocabularyController_1.default.update);
vocabularyRouter.delete("/:id", VocabularyController_1.default.delete);
exports.default = vocabularyRouter;
