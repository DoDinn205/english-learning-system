"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRankSchema = exports.createRankSchema = void 0;
const zod_1 = require("zod");
exports.createRankSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    minXP: zod_1.z.number().int().nonnegative(),
    maxXP: zod_1.z.number().int().nonnegative()
});
exports.updateRankSchema = exports.createRankSchema.partial();
