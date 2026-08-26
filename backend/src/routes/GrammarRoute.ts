import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createGrammarSchema, updateGrammarSchema } from "../validations/GrammarValidation";

import GrammarController from "../controllers/GrammarController";

const grammarRouter = Router();
grammarRouter.get("/", GrammarController.getAll);
grammarRouter.get("/:id", GrammarController.getById);
grammarRouter.post("/", validate(createGrammarSchema), GrammarController.create);
grammarRouter.put("/:id", validate(updateGrammarSchema), GrammarController.update);
grammarRouter.delete("/:id", GrammarController.delete);

export default grammarRouter;