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
    public async create(data: LessonData) {
        const existedModule = await ModuleRepository.findById(data.moduleId);
        if (!existedModule) {
            throw new ApiError(
                404,
                "Module not found"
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