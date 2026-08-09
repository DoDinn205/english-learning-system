import { Router } from "express";

import CEFRLevelController from "../controllers/CEFRLevelController";

const cEFRLevelRouter = Router();
cEFRLevelRouter.get("/", CEFRLevelController.getAll);
cEFRLevelRouter.get("/:id",CEFRLevelController.getById);
cEFRLevelRouter.post("/",CEFRLevelController.create);
cEFRLevelRouter.put("/:id",CEFRLevelController.update);
cEFRLevelRouter.delete("/:id",CEFRLevelController.delete);

export default cEFRLevelRouter;