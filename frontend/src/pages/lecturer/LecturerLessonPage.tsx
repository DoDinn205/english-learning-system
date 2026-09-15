import { useEffect, useState } from "react";
import axios from "axios";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, type Module } from "../../api/module.api";
import { getLessons, createLesson, updateLesson, deleteLesson, type Lesson, type CreateLessonData } from "../../api/lesson.api";

function LecturerLessonPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [selectedModuleId, setSelectedModuleId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState<CreateLessonData>({
        moduleId: "",
        title: "",
        description: "",
        content: "",
        orderIndex: 1,
        isPublished: false
    });
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");
            const [coursesResponse, modulesResponse, lessonsResponse] =
                await Promise.all([
                    getCourses(),
                    getModules(),
                    getLessons()
                ]);
            const courseData = coursesResponse.data;
            const moduleData = modulesResponse.data;
            const lessonData = lessonsResponse.data;
            setCourses(courseData);
            setModules(moduleData);
            setLessons(lessonData);
            if (!selectedCourseId && courseData.length > 0) {
                setSelectedCourseId(courseData[0].id);
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load lessons"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const courseModules = modules.filter(
        (module) => module.courseId === selectedCourseId
    );
    const moduleLessons = lessons.filter(
        (lesson) => lesson.moduleId === selectedModuleId
    );
    const handleCourseChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        const courseId = e.target.value;
        setSelectedCourseId(courseId);
        setSelectedModuleId("");
        setSearch("");
    };
    const handleModuleChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setSelectedModuleId(e.target.value);
        setSearch("");
    };
    const handleOpenCreate = () => {
        if (!selectedModuleId) {
            alert("Please select a module.");
            return;
        }
        const moduleLessons = lessons.filter(
            (lesson) => lesson.moduleId === selectedModuleId
        );
        const nextOrderIndex =
            moduleLessons.length > 0
                ? Math.max(
                    ...moduleLessons.map(
                        (lesson) => lesson.orderIndex
                    )
                ) + 1
                : 1;
        setEditingLesson(null);
        setFormData({
            moduleId: selectedModuleId,
            title: "",
            description: "",
            content: "",
            orderIndex: nextOrderIndex,
            isPublished: false
        });
        setShowModal(true);
    };
    const handleOpenEdit = (lesson: Lesson) => {
        setEditingLesson(lesson);
        setFormData({
            moduleId: lesson.moduleId,
            title: lesson.title,
            description: lesson.description || "",
            content: lesson.content || "",
            orderIndex: lesson.orderIndex,
            isPublished: lesson.isPublished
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
            [name]:
                name === "orderIndex"
                    ? Number(value)
                    : value
        });
    };
    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        if (!formData.moduleId) {
            alert("Please select a module.");
            return;
        }
        if (!formData.title.trim()) {
            alert("Please enter lesson title.");
            return;
        }
        if (formData.orderIndex < 1) {
            alert("Order index must be greater than 0.");
            return;
        }
        try {
            if (editingLesson) {
                await updateLesson(
                    editingLesson.id,
                    formData
                );
                alert("Update Lesson successfully");
            } else {
                await createLesson({
                    ...formData,
                    isPublished: false
                });
                alert("Lesson created successfully!");
            }
            setShowModal(false);
            setEditingLesson(null);
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to save lesson"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const handleDelete = async (lesson: Lesson) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${lesson.title}"?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteLesson(lesson.id);
            alert("Delete Lesson successfully");
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to delete lesson"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const filteredLessons = moduleLessons
        .filter((lesson) => {
            const keyword = search.toLowerCase().trim();
            if (!keyword) {
                return true;
            }
            return lesson.title.toLowerCase().includes(keyword);
        })
        .sort((a, b) => a.orderIndex - b.orderIndex);
    if (loading) {
        return (
            <div className="student-page">
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading lessons...</p>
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
                    <h1>Manage Lessons</h1>
                    <p>Manage lessons for your English courses</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                    disabled={!selectedModuleId}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Lesson
                </button>
            </div>
            <div className="card mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <label className="form-label">
                                Select Course
                            </label>
                            <select
                                className="form-select"
                                value={selectedCourseId}
                                onChange={handleCourseChange}
                            >
                                <option value="">
                                    Select course
                                </option>
                                {courses.map((course) => (
                                    <option
                                        key={course.id}
                                        value={course.id}
                                    >
                                        {course.code} - {course.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">
                                Select Module
                            </label>
                            <select
                                className="form-select"
                                value={selectedModuleId}
                                onChange={handleModuleChange}
                                disabled={!selectedCourseId}
                            >
                                <option value="">
                                    Select module
                                </option>
                                {courseModules.map((module) => (
                                    <option
                                        key={module.id}
                                        value={module.id}
                                    >
                                        Module {module.orderIndex} -{" "}
                                        {module.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">
                                Search Lesson
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search lessons..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    disabled={!selectedModuleId}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {selectedModuleId && (
                <div className="alert alert-info mb-4">
                    <i className="bi bi-book me-2"></i>
                    <strong>
                        {courseModules.find(
                            (module) =>
                                module.id === selectedModuleId
                        )?.title}
                    </strong>
                    {" - "}
                    {filteredLessons.length} lesson
                    {filteredLessons.length !== 1 ? "s" : ""}
                </div>
            )}
            {!selectedModuleId ? (
                <div className="student-empty-state">
                    <i className="bi bi-journal-bookmark"></i>
                    <h3>Select a Module</h3>
                    <p>
                        Please select a course and module to view its lessons.
                    </p>
                </div>
            ) : filteredLessons.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-journal-x"></i>
                    <h3>No Lessons Found</h3>
                    <p>
                        {search
                            ? "No lessons match your search."
                            : "This module does not have any lessons yet."}
                    </p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredLessons.map((lesson) => (
                        <div
                            className="student-course-card"
                            key={lesson.id}
                        >
                            <div className="student-course-thumbnail">
                                <div className="student-course-thumbnail-placeholder">
                                    <i className="bi bi-journal-text"></i>
                                </div>
                                <div className="student-course-level">
                                    Lesson {lesson.orderIndex}
                                </div>
                            </div>
                            <div className="student-course-body">
                                <div className="student-course-title-row">
                                    <h3>{lesson.title}</h3>
                                </div>
                                <p className="student-course-code">
                                    Order: {lesson.orderIndex}
                                </p>
                                <p className="student-course-description">
                                    {lesson.description ||
                                        "No description available."}
                                </p>
                                <div className="mb-3">
                                    {lesson.isPublished ? (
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
                                            handleOpenEdit(lesson)
                                        }
                                    >
                                        <i className="bi bi-pencil me-1"></i>
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(lesson)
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
                                    {editingLesson
                                        ? "Edit Lesson"
                                        : "Add Lesson"}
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
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Module
                                            </label>
                                            <select
                                                className="form-select"
                                                name="moduleId"
                                                value={formData.moduleId}
                                                onChange={handleChange}
                                                disabled={!!editingLesson}
                                            >
                                                <option value="">
                                                    Select module
                                                </option>
                                                {courseModules.map((module) => (
                                                    <option
                                                        key={module.id}
                                                        value={module.id}
                                                    >
                                                        Module{" "}
                                                        {module.orderIndex} -{" "}
                                                        {module.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-8 mb-3">
                                            <label className="form-label">
                                                Lesson Title
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                placeholder="Enter lesson title"
                                            />
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">
                                                Order Index
                                            </label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                name="orderIndex"
                                                min="1"
                                                value={formData.orderIndex}
                                                onChange={handleChange}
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
                                                rows={3}
                                                placeholder="Enter lesson description"
                                            ></textarea>
                                        </div>
                                        <div className="col-12 mb-3">
                                            <label className="form-label">
                                                Content
                                            </label>
                                            <textarea
                                                className="form-control"
                                                name="content"
                                                value={
                                                    formData.content || ""
                                                }
                                                onChange={handleChange}
                                                rows={8}
                                                placeholder="Enter lesson content"
                                            ></textarea>
                                        </div>
                                        {!editingLesson && (
                                            <div className="col-12">
                                                <div className="alert alert-info">
                                                    <i className="bi bi-info-circle me-2"></i>
                                                    New lessons are created as
                                                    unpublished.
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
                                        {editingLesson
                                            ? "Save Changes"
                                            : "Create Lesson"}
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
export default LecturerLessonPage;