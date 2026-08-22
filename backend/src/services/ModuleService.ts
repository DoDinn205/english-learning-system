 import ModuleRepository from "../repositories/ModuleRepository";
import CourseRepository from "../repositories/CourseRepository";
import ApiError from "../common/ApiError";
import { ModuleData } from "../types/Module";

class ModuleService {
    public async findAll() {
        const modules = await ModuleRepository.findAll();
        return modules;
    }
    public async findById(id: string) {
        const module = await ModuleRepository.findById(id);
        if (!module) {
            throw new ApiError(
                404,
                "Module not found"
            );
        }
        return module;
    }
    public async create(data: ModuleData) {
        const existedCourse = await CourseRepository.findById(data.courseId);
        if (!existedCourse) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        return await ModuleRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<ModuleData>
    ) {
        const existedModule = await ModuleRepository.findById(id);
        if (!existedModule) {
            throw new ApiError(
                404,
                "Module not found"
            );
        }
        if (data.courseId) {
            const existedCourse = await CourseRepository.findById(data.courseId);
            if (!existedCourse) {
                throw new ApiError(
                    404,
                    "Course not found"
                );
            }
        }
        return await ModuleRepository.update(id, data);
    }
    public async delete(id: string) {
        const existedModule = await ModuleRepository.findById(id);
        if (!existedModule) {
            throw new ApiError(
                404,
                "Module not found"
            );
        }
        return await ModuleRepository.delete(id);
    }
}

export default new ModuleService();