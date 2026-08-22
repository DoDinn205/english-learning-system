"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const ModuleValidation_1 = require("../validations/ModuleValidation");
const ModuleController_1 = __importDefault(require("../controllers/ModuleController"));
const moduleRouter = (0, express_1.Router)();
moduleRouter.get("/", ModuleController_1.default.getAll);
moduleRouter.get("/:id", ModuleController_1.default.getById);
moduleRouter.post("/", (0, ValidationMiddleware_1.default)(ModuleValidation_1.createModuleSchema), ModuleController_1.default.create);
moduleRouter.put("/:id", (0, ValidationMiddleware_1.default)(ModuleValidation_1.updateModuleSchema), ModuleController_1.default.update);
moduleRouter.delete("/:id", ModuleController_1.default.delete);
exports.default = moduleRouter;
