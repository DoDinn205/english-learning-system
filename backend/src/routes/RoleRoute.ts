import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createRoleSchema, updateRoleSchema } from "../validations/RoleValidation";

import RoleController from "../controllers/RoleController";

const roleRouter = Router();
roleRouter.get("/",Authenticate, Authorize("ADMIN"), RoleController.getAll);
roleRouter.get("/:id",Authenticate, Authorize("ADMIN"), RoleController.getById);
roleRouter.post("/",Authenticate, Authorize("ADMIN"), validate(createRoleSchema), RoleController.create);
roleRouter.put("/:id",Authenticate, Authorize("ADMIN"), validate(updateRoleSchema), RoleController.update);
roleRouter.delete("/:id",Authenticate, Authorize("ADMIN"), RoleController.delete);

export default roleRouter;