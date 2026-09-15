import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCourses, type Course } from "../../api/course.api";
import GuestHeader from "../../components/layout/GuestHeader";

const API_BASE_URL = "http://localhost:3000";

const CourseListPage = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState<Course[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        fetchCourses();
    }, []);
    const fetchCourses = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await getCourses();
            const data = response?.data ?? response;
            setCourses(Array.isArray(data) ? data : []);
        } catch (error: any) {
            setError(
                error?.response?.data?.message ||
                "Không thể tải danh sách khóa học"
            );
        } finally {
            setLoading(false);
        }
    };
    const publishedCourses = courses.filter(
        (course) => course.isPublished
    );
    const filteredCourses = publishedCourses.filter((course) => {
        const keyword = search.trim().toLowerCase();
        if (!keyword) {
            return true;
        }
        return (
            course.title.toLowerCase().includes(keyword) ||
            course.code.toLowerCase().includes(keyword) ||
            course.slug.toLowerCase().includes(keyword)
        );
    });
    const getThumbnailUrl = (course: Course) => {
        if (!course.thumbnail?.fileUrl) {
            return "";
        }
        if (course.thumbnail.fileUrl.startsWith("http")) {
            return course.thumbnail.fileUrl;
        }
        return `${API_BASE_URL}${course.thumbnail.fileUrl}`;
    };
    const handleViewDetail = (id: string) => {
        navigate(`/courses/${id}`);
    };
    return (
        <>
            <GuestHeader />
            <div className="course-list-page">
                <div className="course-page">
                    <div className="course-page-header">
                        <div>
                            <h1>Khóa học</h1>
                            <p>
                                Khám phá các khóa học tiếng Anh và bắt đầu hành trình học tập của bạn.
                            </p>
                        </div>
                    </div>
                    <div className="course-search">
                        <input
                            type="text"
                            placeholder="Tìm kiếm khóa học..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    {loading && (
                        <div className="course-message">
                            Đang tải danh sách khóa học...
                        </div>
                    )}
                    {!loading && error && (
                        <div className="course-message course-error">
                            {error}
                        </div>
                    )}
                    {!loading && !error && filteredCourses.length === 0 && (
                        <div className="course-message">
                            {search
                                ? "Không tìm thấy khóa học phù hợp."
                                : "Hiện chưa có khóa học nào được công khai."}
                        </div>
                    )}
                    {!loading && !error && filteredCourses.length > 0 && (
                        <div className="course-grid">
                            {filteredCourses.map((course) => {
                                const thumbnailUrl = getThumbnailUrl(course);
                                return (
                                    <div
                                        className="course-card"
                                        key={course.id}
                                        onClick={() => handleViewDetail(course.id)}
                                    >
                                        <div className="course-thumbnail">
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
                                        <div className="course-card-content">
                                            <span className="course-code">
                                                {course.code}
                                            </span>
                                            <h2>{course.title}</h2>
                                            <p>
                                                {course.description ||
                                                    "Khóa học tiếng Anh dành cho người học."}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleViewDetail(course.id);
                                                }}
                                            >
                                                Xem chi tiết
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
export default CourseListPage;