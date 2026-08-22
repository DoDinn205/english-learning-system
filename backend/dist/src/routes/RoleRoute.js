"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const RoleValidation_1 = require("../validations/RoleValidation");
const RoleController_1 = __importDefault(require("../controllers/RoleController"));
const roleRouter = (0, express_1.Router)();
roleRouter.get("/", RoleController_1.default.getAll);
roleRouter.get("/:id", RoleController_1.default.getById);
roleRouter.post("/", (0, ValidationMiddleware_1.default)(RoleValidation_1.createRoleSchema), RoleController_1.default.create);
roleRouter.put("/:id", (0, ValidationMiddleware_1.default)(RoleValidation_1.updateRoleSchema), RoleController_1.default.update);
roleRouter.delete("/:id", RoleController_1.default.delete);
exports.default = roleRouter;
