import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createQuestionSchema, updateQuestionSchema } from "../validations/QuestionValidation";

import QuestionController from "../controllers/QuestionController";

const questionRouter = Router();
questionRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuestionController.getAll);
questionRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), QuestionController.getById);
questionRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createQuestionSchema), QuestionController.create);
questionRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateQuestionSchema), QuestionController.update);
questionRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), QuestionController.delete);

export default questionRouter;