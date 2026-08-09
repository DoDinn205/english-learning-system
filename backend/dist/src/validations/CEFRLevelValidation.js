"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCEFRLevelSchema = exports.createCEFRLevelSchema = void 0;
const zod_1 = require("zod");
exports.createCEFRLevelSchema = zod_1.z.object({
    code: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
});
exports.updateCEFRLevelSchema = zod_1.z.object({
    code: zod_1.z.string().min(1).optional(),
    name: zod_1.z.string().min(1).optional(),
    description: zod_1.z.string().min(1).optional(),
});
