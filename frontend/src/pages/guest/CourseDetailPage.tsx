import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { type Course, getCourseById } from "../../api/course.api";
import { enrollCourse } from "../../api/enrollment.api";
import GuestHeader from "../../components/layout/GuestHeader";

const API_BASE_URL = "http://localhost:3000";
const CourseDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        if (id) {
            fetchCourse(id);
        }
    }, [id]);
    const fetchCourse = async (courseId: string) => {
        try {
            setLoading(true);
            setError("");
            const response = await getCourseById(courseId);
            const data = response?.data ?? response;
            setCourse(data);
        } catch (error: any) {
            setError(
                error?.response?.data?.message ||
                "Không thể tải thông tin khóa học"
            );
        } finally {
            setLoading(false);
        }
    };
    const getThumbnailUrl = () => {
        if (!course?.thumbnail?.fileUrl) {
            return "";
        }
        if (course.thumbnail.fileUrl.startsWith("http")) {
            return course.thumbnail.fileUrl;
        }
        return `${API_BASE_URL}${course.thumbnail.fileUrl}`;
    };
    if (loading) {
        return (
            <div className="course-detail-page">
                <div className="course-message">
                    Đang tải thông tin khóa học...
                </div>
            </div>
        );
    }
    if (error || !course) {
        return (
            <div className="course-detail-page">
                <div className="course-message course-error">
                    {error || "Không tìm thấy khóa học"}
                </div>
                <button
                    type="button"
                    onClick={() => navigate("/courses")}
                >
                    Quay lại khóa học
                </button>
            </div>
        );
    }
    const thumbnailUrl = getThumbnailUrl();
    const handleEnroll = async () => {
        const userData = localStorage.getItem("user");
        const accessToken = localStorage.getItem("accessToken");
        console.log("user:",userData);
        console.log("accessToken exists:",!!accessToken);
        if (!userData || !accessToken) {
            alert("Vui lòng đăng nhập để đăng ký khóa học!");
            navigate("/login", {
                state: {
                    from: `/courses/${course.id}`
                }
            });
            return;
        }
        try {
            console.log("Đang gọi API đăng ký: ",course.id);
            await enrollCourse(course.id);
            alert("Đăng ký khóa học thành công!");
        } catch (error: any) {
            alert(
                error?.response?.data?.message ||
                "Đăng ký khóa học thất bại!"
            );
        }
    };
    const handleBack = () => {
        if (location.state?.from) {
            navigate(location.state.from);
            return;
        }
        navigate("/courses");
    };
    return (
        <>
            <GuestHeader />
            <div className="course-detail-page">
                <div className="course-detail-page">
                    <button
                        type="button"
                        className="course-back-button"
                        onClick={handleBack}
                    >
                        ← Quay lại khóa học
                    </button>
                    <section className="course-detail-header">
                        <div className="course-detail-thumbnail">
                            {thumbnailUrl ? (
                                <img
                                    src={thumbnailUrl}
                                    alt={course.title}
                                />
                            ) : (
                                <div className="course-thumbnail-placeholder">
                                    {course.title?.trim().charAt(0).toUpperCase() || "E"}
                                </div>
                            )}
                        </div>
                        <div className="course-detail-info">
                            <span className="course-code">
                                {course.code}
                            </span>
                            <h1>{course.title}</h1>
                            <div className="course-level">
                                {course.level.code} - {course.level.name}
                            </div>
                            <p>
                                {course.description ||
                                    "Chưa có mô tả cho khóa học này."}
                            </p>
                            <button
                                type="button"
                                className="course-enroll-button"
                                onClick={handleEnroll}
                            >
                                Đăng ký khóa học
                            </button>
                        </div>
                    </section>
                    <section className="course-content-section">
                        <h2>Nội dung khóa học</h2>
                        {course.modules.length === 0 ? (
                            <div className="course-message">
                                Khóa học chưa có nội dung.
                            </div>
                        ) : (
                            <div className="course-module-list">
                                {course.modules.map((module, moduleIndex) => (
                                    <div
                                        className="course-module"
                                        key={module.id}
                                    >
                                        <div className="course-module-header">
                                            <div>
                                                <span>
                                                    Module {moduleIndex + 1}
                                                </span>
                                                <h3>{module.title}</h3>
                                            </div>
                                        </div>
                                        {module.description && (
                                            <p className="course-module-description">
                                                {module.description}
                                            </p>
                                        )}
                                        {module.lessons.length === 0 ? (
                                            <div className="course-empty-lesson">
                                                Chưa có bài học.
                                            </div>
                                        ) : (
                                            <div className="course-lesson-list">
                                                {module.lessons.map(
                                                    (lesson, lessonIndex) => (
                                                        <div
                                                            className="course-lesson"
                                                            key={lesson.id}
                                                        >
                                                            <span>
                                                                {lessonIndex + 1}
                                                            </span>
                                                            <div>
                                                                <h4>
                                                                    {lesson.title}
                                                                </h4>
                                                                {lesson.description && (
                                                                    <p>
                                                                        {lesson.description}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </>
    );
};
export default CourseDetailPage;