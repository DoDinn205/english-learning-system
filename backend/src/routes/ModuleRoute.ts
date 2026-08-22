import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createModuleSchema, updateModuleSchema } from "../validations/ModuleValidation";

import ModuleController from "../controllers/ModuleController";

const moduleRouter = Router();
moduleRouter.get("/", ModuleController.getAll);
moduleRouter.get("/:id", ModuleController.getById);
moduleRouter.post("/", validate(createModuleSchema), ModuleController.create);
moduleRouter.put("/:id", validate(updateModuleSchema), ModuleController.update);
moduleRouter.delete("/:id", ModuleController.delete);

export default moduleRouter;