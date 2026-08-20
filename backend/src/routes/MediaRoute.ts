import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createMediaSchema, updateMediaSchema } from "../validations/MediaValidation";

import MediaController from "../controllers/MediaController";

const mediaRouter = Router();
mediaRouter.get("/", MediaController.getAll);
mediaRouter.get("/:id", MediaController.getById);
mediaRouter.post("/", validate(createMediaSchema), MediaController.create);
mediaRouter.put("/:id", validate(updateMediaSchema), MediaController.update);
mediaRouter.delete("/:id", MediaController.delete);

export default mediaRouter;