"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const MediaValidation_1 = require("../validations/MediaValidation");
const MediaController_1 = __importDefault(require("../controllers/MediaController"));
const mediaRouter = (0, express_1.Router)();
mediaRouter.get("/", MediaController_1.default.getAll);
mediaRouter.get("/:id", MediaController_1.default.getById);
mediaRouter.post("/", (0, ValidationMiddleware_1.default)(MediaValidation_1.createMediaSchema), MediaController_1.default.create);
mediaRouter.put("/:id", (0, ValidationMiddleware_1.default)(MediaValidation_1.updateMediaSchema), MediaController_1.default.update);
mediaRouter.delete("/:id", MediaController_1.default.delete);
exports.default = mediaRouter;
