import EnrollmentRepository from "../repositories/EnrollmentRepository";
import CourseRepository from "../repositories/CourseRepository";
import UserRepository from "../repositories/UserRepository";
import ApiError from "../common/ApiError";

class EnrollmentService {
    public async findAll() {
        return await EnrollmentRepository.findAll();
    }
    public async create(
        userId: string,
        courseId: string
    ) {
        const user = await UserRepository.findById(userId);
        if (!user) {
            throw new ApiError(
                404,
                "User not found"
            );
        }
        const course = await CourseRepository.findById(courseId);
        if (!course) {
            throw new ApiError(
                404,
                "Course not found"
            );
        }
        if (!course.isPublished) {
            throw new ApiError(
                409,
                "Course is not published"
            );
        }
        const existingEnrollment =
            await EnrollmentRepository.findByUserAndCourse(userId, courseId);
        if (existingEnrollment) {
            throw new ApiError(
                409,
                "User is already enrolled in this course"
            );
        }
        return await EnrollmentRepository.create({
            userId,
            courseId
        });
    }
    public async enroll(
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
                409,
                "Course is not published"
            );
        }
        const existingEnrollment = await EnrollmentRepository.findByUserAndCourse(userId, courseId);
        if (existingEnrollment) {
            throw new ApiError(
                409,
                "You have already enrolled in this course"
            );
        }
        return await EnrollmentRepository.create({
            userId,
            courseId
        });
    }
    public async getMyEnrollments(userId: string) {
        return await EnrollmentRepository.findAllByUser(userId);
    }
    public async unenroll(
        userId: string,
        courseId: string
    ) {
        const enrollment = await EnrollmentRepository.findByUserAndCourse(userId, courseId);
        if (!enrollment) {
            throw new ApiError(
                404,
                "Enrollment not found"
            );
        }
        return await EnrollmentRepository.delete(userId, courseId);
    }
    public async deleteById(id: string) {
        const enrollment = await EnrollmentRepository.findById(id);
        if (!enrollment) {
            throw new ApiError(
                404,
                "Enrollment not found"
            );
        }
        return await EnrollmentRepository.deleteById(id);
    }
}

export default new EnrollmentService();