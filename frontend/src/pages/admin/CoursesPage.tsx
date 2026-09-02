import { useEffect, useState } from "react";
import { createCourse, deleteCourse, getCourses, updateCourse, type Course, type CreateCourseData } from "../../api/course.api";
import { getCEFRLevels, type CEFRLevel } from "../../api/cefrLevel.api";

function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [levels, setLevels] = useState<CEFRLevel[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [formData, setFormData] = useState<CreateCourseData>({
        levelId: "",
        code: "",
        title: "",
        slug: "",
        description: "",
        thumbnailId: null,
        isPublished: false
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [coursesResponse, levelsResponse] = await Promise.all([
                getCourses(),
                getCEFRLevels()
            ]);
            setCourses(coursesResponse.data);
            setLevels(levelsResponse.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load courses");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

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
            description: course.description,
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
        const {
            name,
            value,
            type
        } = e.target;
        const checked =
            type === "checkbox"
                ? (e.target as HTMLInputElement).checked
                : undefined;
        setFormData({
            ...formData,
            [name]:
                type === "checkbox"
                    ? checked
                    : value
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingCourse) {
                await updateCourse(
                    editingCourse.id,
                    formData
                );
                alert("Update Course successfully");
            } else {
                await createCourse(formData);
                alert("Create Course successfully");
            }
            setShowModal(false);
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    const handleDelete = async (
        id: string
    ) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this Course?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteCourse(id);
            alert("Delete Course successfully");
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Course"
            );
        }
    };

    const getLevelCode = (
        levelId: string
    ) => {
        const level = levels.find(
            (item) => item.id === levelId
        );
        return level?.code || "-";
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Course Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage English learning courses
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Course
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center p-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                                <span className="visually-hidden">
                                    Loading...
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr>
                                        <th>
                                            STT
                                        </th>
                                        <th>
                                            Code
                                        </th>
                                        <th>
                                            Title
                                        </th>
                                        <th>
                                            Level
                                        </th>
                                        <th>
                                            Slug
                                        </th>
                                        <th>
                                            Status
                                        </th>
                                        <th className="text-end">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="text-center text-muted py-4"
                                            >
                                                No Courses found
                                            </td>
                                        </tr>
                                    ) : (
                                        courses.map(
                                            (course, index) => (
                                                <tr
                                                    key={course.id}
                                                >
                                                    <td>
                                                        {index + 1}
                                                    </td>
                                                    <td>
                                                        <span className="fw-semibold">
                                                            {course.code}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {course.title}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {getLevelCode(
                                                                course.levelId
                                                            )}
                                                        </span>
                                                    </td>
                                                    <td className="text-muted">
                                                        {course.slug}
                                                    </td>
                                                    <td>
                                                        {course.isPublished ? (
                                                            <span className="badge text-bg-success">
                                                                Published
                                                            </span>
                                                        ) : (
                                                            <span className="badge text-bg-secondary">
                                                                Draft
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td className="text-end">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() =>
                                                                handleOpenEdit(
                                                                    course
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    course.id
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                    style={{
                        backgroundColor:
                            "rgba(0,0,0,0.5)"
                    }}
                >
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <form
                                onSubmit={
                                    handleSubmit
                                }
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {editingCourse
                                            ? "Edit Course"
                                            : "Add Course"
                                        }
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                CEFR Level
                                            </label>
                                            <select
                                                className="form-select"
                                                name="levelId"
                                                value={
                                                    formData.levelId
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            >
                                                <option value="">
                                                    Select CEFR Level
                                                </option>
                                                {levels.map(
                                                    (level) => (
                                                        <option
                                                            key={level.id}
                                                            value={level.id}
                                                        >
                                                            {level.code} - {level.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">
                                                Course Code
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="code"
                                                value={
                                                    formData.code
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="title"
                                            value={
                                                formData.title
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Slug
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="slug"
                                            value={
                                                formData.slug
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                        />
                                        <div className="form-text">
                                            Example: english-a1-basic
                                        </div>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Description
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="description"
                                            rows={4}
                                            value={
                                                formData.description || ""
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        />
                                    </div>
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            name="isPublished"
                                            checked={
                                                formData.isPublished
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            id="isPublished"
                                        />
                                        <label
                                            className="form-check-label"
                                            htmlFor="isPublished"
                                        >
                                            Published
                                        </label>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-light"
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
                                        {editingCourse
                                            ? "Update"
                                            : "Create"
                                        }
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

export default CoursesPage;