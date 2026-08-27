import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createVocabularySchema, updateVocabularySchema } from "../validations/VocabularyValidation";

import VocabularyController from "../controllers/VocabularyController";

const vocabularyRouter = Router();
vocabularyRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), VocabularyController.getAll);
vocabularyRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), VocabularyController.getById);
vocabularyRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createVocabularySchema), VocabularyController.create);
vocabularyRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateVocabularySchema), VocabularyController.update);
vocabularyRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), VocabularyController.delete);

export default vocabularyRouter;