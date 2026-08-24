"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVocabularySchema = exports.createVocabularySchema = void 0;
const zod_1 = require("zod");
exports.createVocabularySchema = zod_1.z.object({
    lessonId: zod_1.z.string().trim().min(1),
    word: zod_1.z.string().trim().min(1),
    pronunciation: zod_1.z.string().trim().nullable().optional(),
    meaning: zod_1.z.string().trim().min(1),
    example: zod_1.z.string().trim().nullable().optional(),
    audioUrl: zod_1.z.string().trim().nullable().optional(),
    imageId: zod_1.z.string().trim().nullable().optional(),
    difficulty: zod_1.z.number().int().min(1).max(5).optional()
});
exports.updateVocabularySchema = exports.createVocabularySchema.partial();
