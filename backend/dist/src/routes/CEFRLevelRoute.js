"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CEFRLevelController_1 = __importDefault(require("../controllers/CEFRLevelController"));
const cEFRLevelRouter = (0, express_1.Router)();
cEFRLevelRouter.get("/", CEFRLevelController_1.default.getAll);
cEFRLevelRouter.get("/:id", CEFRLevelController_1.default.getById);
cEFRLevelRouter.post("/", CEFRLevelController_1.default.create);
cEFRLevelRouter.put("/:id", CEFRLevelController_1.default.update);
cEFRLevelRouter.delete("/:id", CEFRLevelController_1.default.delete);
exports.default = cEFRLevelRouter;
