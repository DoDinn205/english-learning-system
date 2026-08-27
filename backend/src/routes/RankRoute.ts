import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import Authenticate from "../middlewares/AuthenticateMiddleware";
import Authorize from "../middlewares/AuthorizeMiddleware";
import { createRankSchema, updateRankSchema } from "../validations/RankValidation";

import RankController from "../controllers/RankController";

const rankRouter = Router();
rankRouter.get("/", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), RankController.getAll);
rankRouter.get("/:id", Authenticate, Authorize("STUDENT", "LECTURER", "ADMIN"), RankController.getById);
rankRouter.post("/", Authenticate, Authorize("LECTURER", "ADMIN"), validate(createRankSchema), RankController.create);
rankRouter.put("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), validate(updateRankSchema), RankController.update);
rankRouter.delete("/:id", Authenticate, Authorize("LECTURER", "ADMIN"), RankController.delete);

export default rankRouter;