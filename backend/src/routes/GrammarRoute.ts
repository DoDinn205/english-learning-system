import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createGrammarSchema, updateGrammarSchema } from "../validations/GrammarValidation";
import CheckOwnership from "../middlewares/OwnershipMiddleware";

import GrammarController from "../controllers/GrammarController";

const grammarRouter = Router();
grammarRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), GrammarController.getAll);
grammarRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), GrammarController.getById);
grammarRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("grammar"), validate(createGrammarSchema), GrammarController.create);
grammarRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("grammar"), validate(updateGrammarSchema), GrammarController.update);
grammarRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("grammar"), GrammarController.delete);

export default grammarRouter;