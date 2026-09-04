import StudentCourseRepository from "../repositories/StudentCourseRepository";
import ApiError from "../common/ApiError";

class StudentCourseService {
    public async findCoursesByStudentId(userId: string) {
        const enrollments = await StudentCourseRepository.findCoursesByStudentId(userId);
        return enrollments.map((enrollment) => {
            const course = enrollment.course;
            const modules = course.modules;
            const lessons = modules.flatMap(
                (module) => module.lessons
            );
            const totalModules = modules.length;
            const totalLessons = lessons.length;
            const completedLessons = lessons.filter(
                (lesson) =>
                    lesson.progresses.some(
                        (progress) =>
                            progress.status === "COMPLETED"
                    )
            ).length;
            const progress =
                totalLessons > 0
                    ? Math.round(
                        (completedLessons / totalLessons) * 100
                    )
                    : 0;
            const learningLesson = lessons.find(
                (lesson) =>
                    lesson.progresses.some(
                        (progress) =>
                            progress.status === "LEARNING"
                    )
            );
            const notStartedLesson = lessons.find(
                (lesson) =>
                    !lesson.progresses.some(
                        (progress) =>
                            progress.status === "COMPLETED"
                    )
            );
            const continueLesson =
                learningLesson ||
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
                        moduleTitle:
                            modules.find(
                                (module) =>
                                    module.id ===
                                    continueLesson.moduleId
                            )?.title || ""
                    }
                    : null
            };
        });
    }

    public async findCourseByIdAndStudentId(
        courseId: string,
        userId: string
    ) {
        const enrollment =
            await StudentCourseRepository.findCourseByIdAndStudentId(
                courseId,
                userId
            );
        if (!enrollment) {
            throw new ApiError(
                403,
                "You are not enrolled in this course or the course is not available"
            );
        }
        const course = enrollment.course;
        const modules = course.modules;
        const lessons = modules.flatMap(
            (module) => module.lessons
        );
        const totalLessons = lessons.length;
        const completedLessons = lessons.filter(
            (lesson) =>
                lesson.progresses.some(
                    (progress) =>
                        progress.status === "COMPLETED"
                )
        ).length;
        const progress =
            totalLessons > 0
                ? Math.round(
                    (completedLessons / totalLessons) * 100
                )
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
                description:
                    course.level.description
            },
            totalModules: modules.length,
            totalLessons,
            completedLessons,
            progress,
            modules: modules.map((module) => {
                const moduleLessons =
                    module.lessons;
                const moduleCompletedLessons =
                    moduleLessons.filter(
                        (lesson) =>
                            lesson.progresses.some(
                                (progress) =>
                                    progress.status ===
                                    "COMPLETED"
                            )
                    ).length;
                const moduleProgress =
                    moduleLessons.length > 0
                        ? Math.round(
                            (moduleCompletedLessons /
                                moduleLessons.length) *
                            100
                        )
                        : 0;
                return {
                    id: module.id,
                    title: module.title,
                    description:
                        module.description,
                    orderIndex:
                        module.orderIndex,
                    totalLessons:
                        moduleLessons.length,
                    completedLessons:
                        moduleCompletedLessons,
                    progress:
                        moduleProgress
                };
            })
        };
    }
}

export default new StudentCourseService();