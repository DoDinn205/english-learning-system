"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ValidationMiddleware_1 = __importDefault(require("../middlewares/ValidationMiddleware"));
const LessonValidation_1 = require("../validations/LessonValidation");
const LessonController_1 = __importDefault(require("../controllers/LessonController"));
const lessonRouter = (0, express_1.Router)();
lessonRouter.get("/", LessonController_1.default.getAll);
lessonRouter.get("/:id", LessonController_1.default.getById);
lessonRouter.post("/", (0, ValidationMiddleware_1.default)(LessonValidation_1.createLessonSchema), LessonController_1.default.create);
lessonRouter.put("/:id", (0, ValidationMiddleware_1.default)(LessonValidation_1.updateLessonSchema), LessonController_1.default.update);
lessonRouter.delete("/:id", LessonController_1.default.delete);
exports.default = lessonRouter;
