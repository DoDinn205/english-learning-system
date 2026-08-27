import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createCEFRLevelSchema, updateCEFRLevelSchema } from "../validations/CEFRLevelValidation";

import CEFRLevelController from "../controllers/CEFRLevelController";

const cEFRLevelRouter = Router();
cEFRLevelRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), CEFRLevelController.getAll);
cEFRLevelRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), CEFRLevelController.getById);
cEFRLevelRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createCEFRLevelSchema), CEFRLevelController.create);
cEFRLevelRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateCEFRLevelSchema), CEFRLevelController.update);
cEFRLevelRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CEFRLevelController.delete);

export default cEFRLevelRouter;