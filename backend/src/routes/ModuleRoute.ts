import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createModuleSchema, updateModuleSchema } from "../validations/ModuleValidation";

import ModuleController from "../controllers/ModuleController";

const moduleRouter = Router();
moduleRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), ModuleController.getAll);
moduleRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), ModuleController.getById);
moduleRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createModuleSchema), ModuleController.create);
moduleRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateModuleSchema), ModuleController.update);
moduleRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), ModuleController.delete);

export default moduleRouter;
