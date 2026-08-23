import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createVocabularySchema, updateVocabularySchema } from "../validations/VocabularyValidation";

import VocabularyController from "../controllers/VocabularyController";

const vocabularyRouter = Router();
vocabularyRouter.get("/", VocabularyController.getAll);
vocabularyRouter.get("/:id", VocabularyController.getById);
vocabularyRouter.post("/", validate(createVocabularySchema), VocabularyController.create);
vocabularyRouter.put("/:id", validate(updateVocabularySchema), VocabularyController.update);
vocabularyRouter.delete("/:id", VocabularyController.delete);

export default vocabularyRouter;