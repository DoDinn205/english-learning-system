import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createModuleSchema, updateModuleSchema } from "../validations/ModuleValidation";
import CheckOwnership from "../middlewares/OwnershipMiddleware";

import ModuleController from "../controllers/ModuleController";

const moduleRouter = Router();
moduleRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), ModuleController.getAll);
moduleRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), ModuleController.getById);
moduleRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("module"), validate(createModuleSchema), ModuleController.create);
moduleRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("module"), validate(updateModuleSchema), ModuleController.update);
moduleRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), CheckOwnership("module"), ModuleController.delete);

export default moduleRouter;
