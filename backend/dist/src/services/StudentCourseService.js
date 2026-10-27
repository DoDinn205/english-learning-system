"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const StudentCourseRepository_1 = __importDefault(require("../repositories/StudentCourseRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class StudentCourseService {
    async findCoursesByStudentId(userId) {
        const enrollments = await StudentCourseRepository_1.default.findCoursesByStudentId(userId);
        return enrollments.map((enrollment) => {
            const course = enrollment.course;
            const modules = course.modules;
            const lessons = modules.flatMap((module) => module.lessons);
            const totalModules = modules.length;
            const totalLessons = lessons.length;
            const completedLessons = lessons.filter((lesson) => lesson.progresses.some((progress) => progress.status === "COMPLETED")).length;
            const progress = totalLessons > 0
                ? Math.round((completedLessons / totalLessons) * 100)
                : 0;
            const learningLesson = lessons.find((lesson) => lesson.progresses.some((progress) => progress.status === "LEARNING"));
            const notStartedLesson = lessons.find((lesson) => !lesson.progresses.some((progress) => progress.status === "COMPLETED"));
            const continueLesson = learningLesson ||
                notStartedLesson ||
                lessons[lessons.length - 1] ||
                null;
            return {
                id: course.id,
                code: course.code,
                title: course.title,
                slug: course.slug,
                description: course.description,
                thumbnail: course.thumbnail,
                level: {
                    id: course.level.id,
                    code: course.level.code,
                    name: course.level.name
                },
                totalModules,
                totalLessons,
                completedLessons,
                progress,
                continueLesson: continueLesson
                    ? {
                        id: continueLesson.id,
                        title: continueLesson.title,
                        moduleId: continueLesson.moduleId,
                        moduleTitle: modules.find((module) => module.id ===
                            continueLesson.moduleId)?.title || ""
                    }
                    : null
            };
        });
    }
    async findCourseByIdAndStudentId(courseId, userId) {
        const enrollment = await StudentCourseRepository_1.default.findCourseByIdAndStudentId(courseId, userId);
        if (!enrollment) {
            throw new ApiError_1.default(403, "You are not enrolled in this course or the course is not available");
        }
        const course = enrollment.course;
        const modules = course.modules;
        const lessons = modules.flatMap((module) => module.lessons);
        const totalLessons = lessons.length;
        const completedLessons = lessons.filter((lesson) => lesson.progresses.some((progress) => progress.status === "COMPLETED")).length;
        const progress = totalLessons > 0
            ? Math.round((completedLessons / totalLessons) * 100)
            : 0;
        return {
            id: course.id,
            code: course.code,
            title: course.title,
            slug: course.slug,
            description: course.description,
            thumbnail: course.thumbnail,
            level: {
                id: course.level.id,
                code: course.level.code,
                name: course.level.name,
                description: course.level.description
            },
            totalModules: modules.length,
            totalLessons,
            completedLessons,
            progress,
            modules: modules.map((module) => {
                const moduleLessons = module.lessons;
                const moduleCompletedLessons = moduleLessons.filter((lesson) => lesson.progresses.some((progress) => progress.status ===
                    "COMPLETED")).length;
                const moduleProgress = moduleLessons.length > 0
                    ? Math.round((moduleCompletedLessons /
                        moduleLessons.length) *
                        100)
                    : 0;
                return {
                    id: module.id,
                    title: module.title,
                    description: module.description,
                    orderIndex: module.orderIndex,
                    totalLessons: moduleLessons.length,
                    completedLessons: moduleCompletedLessons,
                    progress: moduleProgress
                };
            })
        };
    }
}
exports.default = new StudentCourseService();
