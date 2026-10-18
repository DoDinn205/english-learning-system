import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getMyCourses, type StudentCourse } from "../../api/studentCourse.api";

function StudentCoursesPage() {
    const navigate = useNavigate();
    const [courses, setCourses] = useState<StudentCourse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        fetchCourses();
    }, []);
    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError("");
            const data = await getMyCourses();
            setCourses(data);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load courses"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const handleContinueLearning = (course: StudentCourse) => {
        if (!course.continueLesson) {
            navigate(`/student/courses/${course.id}/learn`);
            return;
        }
        navigate(
            `/student/courses/${course.id}/learn/lesson/${course.continueLesson.id}`
        );
    };
    if (loading) {
        return (
            <div className="student-page student-courses-page">
                <div className="student-page-header">
                    <div>
                        <h1>My Courses</h1>
                        <p>Continue your English learning journey</p>
                    </div>
                </div>
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading your courses...</p>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="student-page student-courses-page">
                <div className="student-page-header">
                    <div>
                        <h1>My Courses</h1>
                        <p>Continue your English learning journey</p>
                    </div>
                </div>
                <div className="student-error">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <p>{error}</p>
                    <button
                        className="btn btn-primary"
                        onClick={fetchCourses}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }
    return (
        <div className="student-page student-courses-page">
            <div className="student-page-header">
                <div>
                    <h1>My Courses</h1>
                    <p>
                        Continue your English learning journey
                    </p>
                </div>
                <div className="student-course-count">
                    <i className="bi bi-mortarboard-fill"></i>
                    <span>
                        {courses.length} Course
                        {courses.length !== 1 ? "s" : ""}
                    </span>
                </div>
            </div>
            {courses.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-journal-x"></i>
                    <h3>No Courses Yet</h3>
                    <p>
                        You have not enrolled in any courses yet.
                    </p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {courses.map((course) => (
                        <div
                            className="student-course-card"
                            key={course.id}
                        >
                            <div className="student-course-thumbnail">
                                {course.thumbnail?.fileUrl ? (
                                    <img
                                        src={course.thumbnail.fileUrl}
                                        alt={course.title}
                                    />
                                ) : (
                                    <div className="student-course-thumbnail-placeholder">
                                        <i className="bi bi-mortarboard-fill"></i>
                                    </div>
                                )}
                                <div className="student-course-level">
                                    {course.level.code}
                                </div>
                            </div>
                            <div className="student-course-body">
                                <div className="student-course-title-row">
                                    <h3>{course.title}</h3>
                                </div>
                                <p className="student-course-code">
                                    {course.code}
                                </p>
                                <p className="student-course-description">
                                    {course.description ||
                                        "Start learning and improve your English skills."}
                                </p>
                                <div className="student-course-stats">
                                    <div className="student-course-stat">
                                        <i className="bi bi-collection"></i>
                                        <span>
                                            {course.totalModules} Modules
                                        </span>
                                    </div>
                                    <div className="student-course-stat">
                                        <i className="bi bi-book"></i>
                                        <span>
                                            {course.completedLessons}/
                                            {course.totalLessons} Lessons
                                        </span>
                                    </div>
                                </div>
                                <div className="student-course-progress">
                                    <div className="student-course-progress-info">
                                        <span>Progress</span>
                                        <strong>
                                            {course.progress}%
                                        </strong>
                                    </div>
                                    <div className="progress">
                                        <div
                                            className="progress-bar"
                                            role="progressbar"
                                            style={{
                                                width: `${course.progress}%`
                                            }}
                                            aria-valuenow={course.progress}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                        />
                                    </div>
                                </div>
                                <div className="student-course-actions">
                                    <button
                                        className="btn-continue-learning"
                                        onClick={() =>
                                            handleContinueLearning(course)
                                        }
                                    >
                                        <i className="bi bi-play-circle-fill"></i>
                                        <span>
                                            {course.continueLesson
                                                ? "Continue Learning"
                                                : "View Course"}
                                        </span>
                                    </button>
                                    <button
                                        className="btn-view-course"
                                        onClick={() =>
                                            navigate(
                                                `/student/courses/${course.id}/learn`
                                            )
                                        }
                                    >
                                        <i className="bi bi-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default StudentCoursesPage;