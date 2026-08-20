import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createRoleSchema, updateRoleSchema } from "../validations/RoleValidation";

import RoleController from "../controllers/RoleController";

const roleRouter = Router();
roleRouter.get("/", RoleController.getAll);
roleRouter.get("/:id", RoleController.getById);
roleRouter.post("/", validate(createRoleSchema), RoleController.create);
roleRouter.put("/:id", validate(updateRoleSchema), RoleController.update);
roleRouter.delete("/:id", RoleController.delete);

export default roleRouter;