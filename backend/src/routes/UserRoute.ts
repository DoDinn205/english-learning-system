import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createUserSchema, updateUserSchema } from "../validations/UserValidation";

import UserController from "../controllers/UserController";

const userRouter = Router();
userRouter.get("/", UserController.getAll);
userRouter.get("/:id", UserController.getById);
userRouter.post("/", validate(createUserSchema), UserController.create);
userRouter.put("/:id", validate(updateUserSchema), UserController.update);
userRouter.delete("/:id", UserController.delete);

export default userRouter;