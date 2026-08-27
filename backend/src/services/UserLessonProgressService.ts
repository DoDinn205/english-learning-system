import UserLessonProgressRepository from "../repositories/UserLessonProgressRepository";
import LessonRepository from "../repositories/LessonRepository";
import ApiError from "../common/ApiError";

class UserLessonProgressService {
    public async start(
        userId: string,
        lessonId: string
    ) {
        const lesson = await LessonRepository.findById(lessonId);
        if (!lesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        if (!lesson.isPublished) {
            throw new ApiError(
                409,
                "Lesson is not published"
            );
        }
        const progress = await UserLessonProgressRepository.findByUserAndLesson(
            userId,
            lessonId
        );
        if (!progress) {
            return await UserLessonProgressRepository.create(
                userId,
                lessonId
            );
        }
        if (progress.status === "COMPLETED") {
            throw new ApiError(
                409,
                "Lesson has already been completed"
            );
        }
        if (progress.status === "LEARNING") {
            return progress;
        }
        return await UserLessonProgressRepository.start(userId, lessonId);
    }
    public async complete(
        userId: string,
        lessonId: string
    ) {
        const lesson = await LessonRepository.findById(lessonId);
        if (!lesson) {
            throw new ApiError(
                404,
                "Lesson not found"
            );
        }
        if (!lesson.isPublished) {
            throw new ApiError(
                409,
                "Lesson is not published"
            );
        }
        let progress = await UserLessonProgressRepository.findByUserAndLesson(userId, lessonId);
        if (!progress) {
            progress = await UserLessonProgressRepository.create(userId, lessonId);
        }
        if (progress.status === "COMPLETED") {
            throw new ApiError(
                409,
                "Lesson has already been completed"
            );
        }
        return await UserLessonProgressRepository.complete(userId, lessonId);
    }
    public async getMyProgress(userId: string) {
        return await UserLessonProgressRepository.findAllByUser(userId);
    }
}

export default new UserLessonProgressService();