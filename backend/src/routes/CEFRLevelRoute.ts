import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createCEFRLevelSchema, updateCEFRLevelSchema } from "../validations/CEFRLevelValidation";

import CEFRLevelController from "../controllers/CEFRLevelController";

const cEFRLevelRouter = Router();
cEFRLevelRouter.get("/", CEFRLevelController.getAll);
cEFRLevelRouter.get("/:id", CEFRLevelController.getById);
cEFRLevelRouter.post("/", validate(createCEFRLevelSchema), CEFRLevelController.create);
cEFRLevelRouter.put("/:id", validate(updateCEFRLevelSchema), CEFRLevelController.update);
cEFRLevelRouter.delete("/:id", CEFRLevelController.delete);

export default cEFRLevelRouter;