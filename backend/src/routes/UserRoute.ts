import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createUserSchema, updateUserSchema } from "../validations/UserValidation";

import UserController from "../controllers/UserController";

const userRouter = Router();
userRouter.get("/", Authenticate, Authorize("ADMIN"), UserController.getAll);
userRouter.get("/:id", Authenticate, Authorize("ADMIN"), UserController.getById);
userRouter.post("/", Authenticate, Authorize("ADMIN"), validate(createUserSchema), UserController.create);
userRouter.put("/:id", Authenticate, Authorize("ADMIN"), validate(updateUserSchema), UserController.update);
userRouter.delete("/:id", Authenticate, Authorize("ADMIN"), UserController.delete);

export default userRouter;