"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const StudentLearningRepository_1 = __importDefault(require("../repositories/StudentLearningRepository"));
const CourseRepository_1 = __importDefault(require("../repositories/CourseRepository"));
const EnrollmentRepository_1 = __importDefault(require("../repositories/EnrollmentRepository"));
const ApiError_1 = __importDefault(require("../common/ApiError"));
class StudentLearningService {
    async getCourseLearning(userId, courseId) {
        const course = await CourseRepository_1.default.findById(courseId);
        if (!course) {
            throw new ApiError_1.default(404, "Course not found");
        }
        if (!course.isPublished) {
            throw new ApiError_1.default(404, "Course is not publish");
        }
        const enrollment = await EnrollmentRepository_1.default.findByUserAndCourse(userId, courseId);
        if (!enrollment) {
            throw new ApiError_1.default(403, "You are not enrolled in this course");
        }
        const learningData = await StudentLearningRepository_1.default.findCourseLearningData(courseId, userId);
        if (!learningData) {
            throw new ApiError_1.default(404, "Course learning data not found");
        }
        return {
            id: learningData.id,
            code: learningData.code,
            title: learningData.title,
            description: learningData.description,
            level: {
                id: learningData.level.id,
                code: learningData.level.code,
                name: learningData.level.name
            },
            modules: learningData.modules.map((module) => ({
                id: module.id,
                title: module.title,
                description: module.description,
                orderIndex: module.orderIndex,
                isPublished: module.isPublished,
                lessons: module.lessons.map((lesson) => {
                    const progress = lesson.progresses[0];
                    return {
                        id: lesson.id,
                        title: lesson.title,
                        description: lesson.description,
                        orderIndex: lesson.orderIndex,
                        type: "LESSON",
                        status: progress?.status ??
                            "NOT_STARTED"
                    };
                }),
                quizzes: module.lessons.flatMap((lesson) => lesson.quizzes.map((quiz) => ({
                    id: quiz.id,
                    lessonId: lesson.id,
                    lessonTitle: lesson.title,
                    title: quiz.title,
                    description: quiz.description,
                    type: "QUIZ",
                    status: quiz.attempts.length > 0
                        ? "COMPLETED"
                        : "NOT_STARTED"
                })))
            }))
        };
    }
}
exports.default = new StudentLearningService();
