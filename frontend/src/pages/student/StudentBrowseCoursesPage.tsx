import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { getCourses, type Course } from "../../api/course.api";
import { getMyEnrollments, type Enrollment } from "../../api/enrollment.api";

function StudentBrowseCoursesPage() {
    const navigate = useNavigate();
    const [courses, setCourses] = useState<Course[]>([]);
    const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        fetchData();
    }, []);
    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await getCourses();
            const publishedCourses = response.data.filter(
                (course: Course) => course.isPublished
            );
            setCourses(publishedCourses);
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
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const [courseResponse, enrollmentResponse] =
                await Promise.all([
                    getCourses(),
                    getMyEnrollments()
                ]);

            const publishedCourses = courseResponse.data.filter(
                (course: Course) => course.isPublished
            );

            setCourses(publishedCourses);

            const enrolledIds = enrollmentResponse.data.map(
                (item: Enrollment) => item.courseId
            );

            setEnrolledCourseIds(enrolledIds);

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
    const isEnrolled = (courseId: string) =>
        enrolledCourseIds.includes(courseId);
    const filteredCourses = courses.filter((course) => {
        const keyword = search.toLowerCase().trim();
        if (!keyword) {
            return true;
        }
        return (
            course.title.toLowerCase().includes(keyword) ||
            course.code.toLowerCase().includes(keyword) ||
            course.description?.toLowerCase().includes(keyword)
        );
    });
    if (loading) {
        return (
            <div className="student-page student-courses-page">
                <div className="student-page-header">
                    <div>
                        <h1>Browse Courses</h1>
                        <p>Explore courses and find your next learning journey</p>
                    </div>
                </div>
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading courses...</p>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="student-page student-courses-page">
                <div className="student-page-header">
                    <div>
                        <h1>Browse Courses</h1>
                        <p>Explore courses and find your next learning journey</p>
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
                    <h1>Browse Courses</h1>
                    <p>
                        Explore all available courses and start learning
                    </p>
                </div>
                <div className="student-course-count">
                    <i className="bi bi-book-fill"></i>
                    <span>
                        {courses.length} Course
                        {courses.length !== 1 ? "s" : ""}
                    </span>
                </div>
            </div>
            <div className="student-course-search">
                <i className="bi bi-search"></i>
                <input
                    type="text"
                    placeholder="Search courses..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            {filteredCourses.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-search"></i>
                    <h3>No Courses Found</h3>
                    <p>
                        No courses match your search.
                    </p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredCourses.map((course) => (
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
                                    {course.level?.code}
                                </div>
                                {isEnrolled(course.id) && (
                                    <div className="student-course-enrolled">
                                        <i className="bi bi-check-circle-fill"></i>
                                        Enrolled
                                    </div>
                                )}
                            </div>
                            <div className="student-course-body">
                                <h3>{course.title}</h3>
                                <p className="student-course-code">
                                    {course.code}
                                </p>
                                <p className="student-course-description">
                                    {course.description ||
                                        "Start learning and improve your English skills."}
                                </p>
                                <div className="student-course-actions">
                                    {isEnrolled(course.id) ? (
                                        <button
                                            className="btn-go-course"
                                            onClick={() =>
                                                navigate(`/student/courses/${course.id}/learn`)
                                            }
                                        >
                                            <i className="bi bi-play-circle-fill"></i>
                                            <span>Go to Course</span>
                                        </button>
                                    ) : (
                                        <button
                                            className="btn-continue-learning"
                                            onClick={() =>
                                                navigate(`/courses/${course.id}`, {
                                                    state: {
                                                        from: "/student/courses/browse"
                                                    }
                                                })
                                            }
                                        >
                                            <i className="bi bi-eye-fill"></i>
                                            <span>View Course</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )
            }
        </div >
    );
}
export default StudentBrowseCoursesPage;