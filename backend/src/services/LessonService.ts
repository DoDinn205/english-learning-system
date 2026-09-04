import LessonRepository from "../repositories/LessonRepository";
import ModuleRepository from "../repositories/ModuleRepository";
import ApiError from "../common/ApiError";
import { LessonData } from "../types/Lesson";

class LessonService {
    public async findAll() {
        const lessons = await LessonRepository.findAll();
        return lessons;
    }
    public async findById(id: string) {
        const lesson = await LessonRepository.findById(id);
        if (!lesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        return lesson;
    }
    public async findPublishedById(id: string) {
        const lesson = await LessonRepository.findPublishedById(id);
        if (!lesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        return lesson;
    }
    public async create(data: LessonData) {
        const existedModule = await ModuleRepository.findById(data.moduleId);
        if (!existedModule) {
            throw new ApiError(
                404,
                "Module not found"
            );
        }
        const existedLesson = await LessonRepository.findByModuleAndOrderIndex(
            data.moduleId,
            data.orderIndex
        );
        if (existedLesson) {
            throw new ApiError(
                409,
                "Lesson order index already exists in this module"
            );
        }
        return await LessonRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<LessonData>
    ) {
        const existedLesson = await LessonRepository.findById(id);
        if (!existedLesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        if (data.moduleId) {
            const existedModule = await ModuleRepository.findById(data.moduleId);
            if (!existedModule) {
                throw new ApiError(
                    404,
                    "Module not found"
                );
            }
        }
        if (
            data.moduleId ||
            data.orderIndex !== undefined
        ) {
            const moduleId = data.moduleId ?? existedLesson.moduleId;
            const orderIndex = data.orderIndex ?? existedLesson.orderIndex;
            const lessonWithSameOrder = await LessonRepository.findByModuleAndOrderIndex(moduleId, orderIndex);
            if (
                lessonWithSameOrder &&
                lessonWithSameOrder.id !== existedLesson.id
            ) {
                throw new ApiError(
                    409,
                    "Lesson order index already exists in this module"
                );
            }
        }
        return await LessonRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedLesson = await LessonRepository.findById(id);
        if (!existedLesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        return await LessonRepository.delete(id);
    }
}

export default new LessonService();