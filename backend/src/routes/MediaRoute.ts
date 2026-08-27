import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createMediaSchema, updateMediaSchema } from "../validations/MediaValidation";

import MediaController from "../controllers/MediaController";

const mediaRouter = Router();
mediaRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), MediaController.getAll);
mediaRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), MediaController.getById);
mediaRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createMediaSchema), MediaController.create);
mediaRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateMediaSchema), MediaController.update);
mediaRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), MediaController.delete);

export default mediaRouter;