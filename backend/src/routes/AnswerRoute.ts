import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createAnswerSchema, updateAnswerSchema } from "../validations/AnswerValidation";

import AnswerController from "../controllers/AnswerController";

const answerRouter = Router();
answerRouter.get("/", Authenticate, Authorize("LECTURER", "ADMIN"), AnswerController.getAll);
answerRouter.get("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), AnswerController.getById);
answerRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createAnswerSchema), AnswerController.create);
answerRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateAnswerSchema), AnswerController.update);
answerRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), AnswerController.delete);

export default answerRouter;