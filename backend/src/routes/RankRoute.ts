import { Router } from "express";
import validate from "../middlewares/ValidationMiddleware";
import { createRankSchema, updateRankSchema } from "../validations/RankValidation";

import RankController from "../controllers/RankController";

const rankRouter = Router();
rankRouter.get("/", RankController.getAll);
rankRouter.get("/:id", RankController.getById);
rankRouter.post("/", validate(createRankSchema), RankController.create);
rankRouter.put("/:id", validate(updateRankSchema), RankController.update);
rankRouter.delete("/:id", RankController.delete);

export default rankRouter;