import { useEffect, useState } from "react";
import axios from "axios";
import { getCourses, createCourse, updateCourse, deleteCourse, type Course, type CreateCourseData } from "../../api/course.api";
import { getCEFRLevels, type CEFRLevel } from "../../api/cefrLevel.api";
import { getMedia, type Media } from "../../api/media.api";

function LecturerPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [levels, setLevels] = useState<CEFRLevel[]>([]);
    const [medias, setMedias] = useState<Media[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState<CreateCourseData>({
        levelId: "",
        code: "",
        title: "",
        slug: "",
        description: "",
        thumbnailId: null,
        isPublished: false
    });
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");
            const [coursesResponse, levelsResponse, mediasResponse] =
                await Promise.all([
                    getCourses(),
                    getCEFRLevels(),
                    getMedia()
                ]);
            setCourses(coursesResponse.data);
            setLevels(levelsResponse.data);
            setMedias(mediasResponse.data);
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
    const handleOpenCreate = () => {
        setEditingCourse(null);
        setFormData({
            levelId: levels.length > 0 ? levels[0].id : "",
            code: "",
            title: "",
            slug: "",
            description: "",
            thumbnailId: null,
            isPublished: false
        });
        setShowModal(true);
    };
    const handleOpenEdit = (course: Course) => {
        setEditingCourse(course);
        setFormData({
            levelId: course.levelId,
            code: course.code,
            title: course.title,
            slug: course.slug,
            description: course.description || "",
            thumbnailId: course.thumbnailId,
            isPublished: course.isPublished
        });
        setShowModal(true);
    };
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLSelectElement |
            HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };
    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        if (!formData.levelId) {
            alert("Please select a level.");
            return;
        }
        if (!formData.code.trim()) {
            alert("Please enter course code.");
            return;
        }
        if (!formData.title.trim()) {
            alert("Please enter course title.");
            return;
        }
        if (!formData.slug.trim()) {
            alert("Please enter course slug.");
            return;
        }
        try {
            if (editingCourse) {
                console.log("EDIT COURSE ID:", editingCourse.id);
                console.log("EDIT COURSE:", editingCourse);
                await updateCourse(
                    editingCourse.id,
                    formData
                );
                alert("Update Course successfully");

            } else {
                await createCourse({
                    ...formData,
                    isPublished: false
                });
                alert("Course created successfully!");
            }
            setShowModal(false);
            setEditingCourse(null);
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to save course"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const handleDelete = async (course: Course) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${course.title}"?`
        );

        if (!confirmed) {
            return;
        }

        console.log("DELETE COURSE ID:", course.id);
        console.log("DELETE COURSE:", course);

        try {
            await deleteCourse(course.id);
            alert("Delete Course successfully");
            await fetchData();
        } catch (error: any) {
            console.error("DELETE ERROR:", error);
            alert(
                error.response?.data?.message ||
                "Failed to delete course"
            );
        }
    };
    const filteredCourses = courses.filter((course) => {
        const keyword = search.toLowerCase().trim();
        if (!keyword) {
            return true;
        }
        return (
            course.title.toLowerCase().includes(keyword) ||
            course.code.toLowerCase().includes(keyword) ||
            course.slug.toLowerCase().includes(keyword)
        );
    });
    if (loading) {
        return (
            <div className="student-page">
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
            <div className="student-page">
                <div className="student-error">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <p>{error}</p>
                    <button
                        className="btn btn-primary"
                        onClick={fetchData}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }
    return (
        <div className="student-page">
            <div className="student-page-header">
                <div>
                    <h1>Manage Courses</h1>
                    <p>Create and manage your English courses</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Course
                </button>
            </div>
            <div className="card mb-4">
                <div className="card-body">
                    <div className="input-group">
                        <span className="input-group-text">
                            <i className="bi bi-search"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search courses..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />
                    </div>
                </div>
            </div>
            {filteredCourses.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-journal-x"></i>
                    <h3>No Courses Found</h3>
                    <p>
                        {search
                            ? "No courses match your search."
                            : "You have not created any courses yet."}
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
                                        "No description available."}
                                </p>
                                <div className="mb-3">
                                    {course.isPublished ? (
                                        <span className="badge bg-success">
                                            <i className="bi bi-check-circle me-1"></i>
                                            Published
                                        </span>
                                    ) : (
                                        <span className="badge bg-secondary">
                                            <i className="bi bi-clock me-1"></i>
                                            Unpublished
                                        </span>
                                    )}
                                </div>
                                <div className="student-course-actions">
                                    <button
                                        className="btn btn-outline-primary"
                                        onClick={() =>
                                            handleOpenEdit(course)
                                        }
                                    >
                                        <i className="bi bi-pencil me-1"></i>
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(course)
                                        }
                                    >
                                        <i className="bi bi-trash me-1"></i>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {editingCourse
                                        ? "Edit Course"
                                        : "Add Course"}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                ></button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Course Code
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="code"
                                                value={formData.code}
                                                onChange={handleChange}
                                                placeholder="Example: ENG-A1"
                                            />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Level
                                            </label>
                                            <select
                                                className="form-select"
                                                name="levelId"
                                                value={formData.levelId}
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    Select level
                                                </option>
                                                {levels.map((level) => (
                                                    <option
                                                        key={level.id}
                                                        value={level.id}
                                                    >
                                                        {level.code} -{" "}
                                                        {level.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Course Title
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                placeholder="Enter course title"
                                            />
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Slug
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="slug"
                                                value={formData.slug}
                                                onChange={handleChange}
                                                placeholder="example-english-course"
                                            />
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Description
                                            </label>
                                            <textarea
                                                className="form-control"
                                                name="description"
                                                value={
                                                    formData.description || ""
                                                }
                                                onChange={handleChange}
                                                rows={4}
                                                placeholder="Enter course description"
                                            ></textarea>
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Thumbnail
                                            </label>
                                            <select
                                                className="form-select"
                                                name="thumbnailId"
                                                value={
                                                    formData.thumbnailId || ""
                                                }
                                                onChange={handleChange}
                                            >
                                                <option value="">
                                                    No thumbnail
                                                </option>
                                                {medias.map((media) => (
                                                    <option
                                                        key={media.id}
                                                        value={media.id}
                                                    >
                                                        {media.fileName}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        {!editingCourse && (
                                            <div className="col-12">
                                                <div className="alert alert-info">
                                                    <i className="bi bi-info-circle me-2"></i>
                                                    New courses are created as
                                                    unpublished. They must be
                                                    reviewed and published by
                                                    an administrator.
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        <i className="bi bi-check-lg me-1"></i>
                                        {editingCourse
                                            ? "Save Changes"
                                            : "Create Course"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default LecturerPage;