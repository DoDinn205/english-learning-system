"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const RankValidation_1 = require("../validations/RankValidation");
const RankController_1 = __importDefault(require("../controllers/RankController"));
const rankRouter = (0, express_1.Router)();
rankRouter.get("/", RankController_1.default.getAll);
rankRouter.get("/:id", RankController_1.default.getById);
rankRouter.post("/", (0, ValidationMiddleware_1.default)(RankValidation_1.createRankSchema), RankController_1.default.create);
rankRouter.put("/:id", (0, ValidationMiddleware_1.default)(RankValidation_1.updateRankSchema), RankController_1.default.update);
rankRouter.delete("/:id", RankController_1.default.delete);
exports.default = rankRouter;
