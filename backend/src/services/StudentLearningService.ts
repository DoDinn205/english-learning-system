import StudentLearningRepository from "../repositories/StudentLearningRepository";
import CourseRepository from "../repositories/CourseRepository";
import EnrollmentRepository from "../repositories/EnrollmentRepository";
import ApiError from "../common/ApiError";

class StudentLearningService {
    public async getCourseLearning(
        userId: string,
        courseId: string
    ) {
        const course = await CourseRepository.findById(courseId);
        if (!course) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        if (!course.isPublished) {
            throw new ApiError(
                404,
                "Course is not publish"
            );
        }
        const enrollment =
            await EnrollmentRepository.findByUserAndCourse(
                userId,
                courseId
            );
        if (!enrollment) {
            throw new ApiError(
                403,
                "You are not enrolled in this course"
            );
        }
        const learningData =
            await StudentLearningRepository.findCourseLearningData(
                courseId,
                userId
            );
        if (!learningData) {
            throw new ApiError(
                404,
                "Course learning data not found"
            );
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
            modules: learningData.modules.map(
                (module) => ({
                    id: module.id,
                    title: module.title,
                    description: module.description,
                    orderIndex: module.orderIndex,
                    isPublished: module.isPublished,
                    lessons: module.lessons.map(
                        (lesson) => {
                            const progress =
                                lesson.progresses[0];
                            return {
                                id: lesson.id,
                                title: lesson.title,
                                description:
                                    lesson.description,
                                orderIndex:
                                    lesson.orderIndex,
                                type: "LESSON",
                                status:
                                    progress?.status ??
                                    "NOT_STARTED"
                            };
                        }
                    ),
                    quizzes: module.lessons.flatMap(
                        (lesson) =>
                            lesson.quizzes.map(
                                (quiz) => ({
                                    id: quiz.id,
                                    lessonId: lesson.id,
                                    lessonTitle:
                                        lesson.title,
                                    title: quiz.title,
                                    description:
                                        quiz.description,
                                    type: "QUIZ",
                                    status:
                                        quiz.attempts.length > 0
                                            ? "COMPLETED"
                                            : "NOT_STARTED"
                                })
                            )
                    )
                })
            )
        };
    }
}

export default new StudentLearningService();