import CourseRepository from "../repositories/CourseRepository";
import CEFRLevelRepository from "../repositories/CEFRLevelRepository";
import UserRepository from "../repositories/UserRepository";
import MediaRepository from "../repositories/MediaRepository";
import ApiError from "../common/ApiError";
import { CourseData } from "../types/Course";
import { JwtPayload } from "../utils/Jwt";

class CourseService {
    private assertCanManage(
        course: { createdBy: string },
        user: JwtPayload
    ) {
        if (user.role === "ADMIN") {
            return;
        }
        if (course.createdBy !== user.userId) {
            throw new ApiError(
                403,
                "You can only manage your own courses"
            );
        }
    }
    public async findAll() {
        const courses = await CourseRepository.findAll();
        return courses;
    }

    public async findById(id: string) {
        const course = await CourseRepository.findById(id);
        if (!course) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        return course;
    }
    public async findPublishedById(id: string) {
        const course = await CourseRepository.findPublishedById(id);
        if (!course) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        return course;
    }
    public async create(data: CourseData) {
        const existedCourseCode = await CourseRepository.findByCode(data.code);
        if (existedCourseCode) {
            throw new ApiError(
                409,
                "Course code already exists"
            );
        }
        const existedCourseSlug = await CourseRepository.findBySlug(data.slug);
        if (existedCourseSlug) {
            throw new ApiError(
                409,
                "Course slug already exists"
            );
        }
        const level = await CEFRLevelRepository.findById(data.levelId);
        if (!level) {
            throw new ApiError(
                404,
                "CEFR Level not found"
            );
        }
        const user = await UserRepository.findById(data.createdBy);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        if (data.thumbnailId) {
            const media = await MediaRepository.findById(data.thumbnailId);
            if (!media) {
                throw new ApiError(
                    404,
                    "Media not found"
                );
            }
        }
        return await CourseRepository.create(data);
    }
    public async update(
        id: string,
        data: Partial<CourseData>,
        user: JwtPayload
    ) {
        const existedCourse = await CourseRepository.findById(id);
        if (!existedCourse) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        this.assertCanManage(existedCourse, user);
        if (data.code) {
            const courseWithSameCode = await CourseRepository.findByCode(data.code);
            if (courseWithSameCode && courseWithSameCode.id !== existedCourse.id) {
                throw new ApiError(
                    409,
                    "Course code already exists"
                );
            }
        }
        if (data.slug) {
            const courseWithSameSlug = await CourseRepository.findBySlug(data.slug);
            if (courseWithSameSlug && courseWithSameSlug.id !== existedCourse.id) {
                throw new ApiError(
                    409,
                    "Course slug already exists"
                );
            }
        }
        if (data.levelId) {
            const level = await CEFRLevelRepository.findById(data.levelId);
            if (!level) {
                throw new ApiError(
                    404,
                    "CEFR Level not found"
                );
            }
        }
        if (data.thumbnailId) {
            const media = await MediaRepository.findById(data.thumbnailId);
            if (!media) {
                throw new ApiError(
                    404,
                    "Media not found"
                )
            }
        }
        return await CourseRepository.update(id, data);
    }
    public async delete(
        id: string,
        user: JwtPayload
    ) {
        const existedCourse = await CourseRepository.findById(id);
        if (!existedCourse) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        this.assertCanManage(existedCourse, user);
        return await CourseRepository.delete(id);
    }
}

export default new CourseService();