"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const UserValidation_1 = require("../validations/UserValidation");
const UserController_1 = __importDefault(require("../controllers/UserController"));
const userRouter = (0, express_1.Router)();
userRouter.get("/", UserController_1.default.getAll);
userRouter.get("/:id", UserController_1.default.getById);
userRouter.post("/", (0, ValidationMiddleware_1.default)(UserValidation_1.createUserSchema), UserController_1.default.create);
userRouter.put("/:id", (0, ValidationMiddleware_1.default)(UserValidation_1.updateUserSchema), UserController_1.default.update);
userRouter.delete("/:id", UserController_1.default.delete);
exports.default = userRouter;
