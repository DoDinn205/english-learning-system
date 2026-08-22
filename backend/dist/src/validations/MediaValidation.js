"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMediaSchema = exports.createMediaSchema = void 0;
const zod_1 = require("zod");
exports.createMediaSchema = zod_1.z.object({
    fileName: zod_1.z.string().trim().min(1),
    fileUrl: zod_1.z.string().trim().min(1),
    mimeType: zod_1.z.string().trim().min(1),
    fileSize: zod_1.z.number().int().nonnegative()
});
exports.updateMediaSchema = exports.createMediaSchema.partial();
