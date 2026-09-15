import { useEffect, useState } from "react";
import axios from "axios";
import { getCourses, type Course } from "../../api/course.api";
import { getModules, createModule, updateModule, deleteModule, type Module, type CreateModuleData } from "../../api/module.api";

function LecturerModulePage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingModule, setEditingModule] = useState<Module | null>(null);
    const [search, setSearch] = useState("");
    const [formData, setFormData] = useState<CreateModuleData>({
        courseId: "",
        title: "",
        description: "",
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
            const [coursesResponse, modulesResponse] = await Promise.all([
                getCourses(),
                getModules()
            ]);
            const courseData = coursesResponse.data;
            const moduleData = modulesResponse.data;
            setCourses(courseData);
            setModules(moduleData);
            if (!selectedCourseId && courseData.length > 0) {
                setSelectedCourseId(courseData[0].id);
                setFormData((prev) => ({
                    ...prev,
                    courseId: courseData[0].id
                }));
            }
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load modules"
                );
            } else {
                setError("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    };
    const handleCourseChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        const courseId = e.target.value;
        setSelectedCourseId(courseId);
        setSearch("");
    };
    const handleOpenCreate = () => {
        const courseModules = modules.filter(
            (module) => module.courseId === selectedCourseId
        );
        const nextOrderIndex =
            courseModules.length > 0
                ? Math.max(...courseModules.map((module) => module.orderIndex)) + 1
                : 1;
        setEditingModule(null);
        setFormData({
            courseId: selectedCourseId,
            title: "",
            description: "",
            orderIndex: nextOrderIndex,
            isPublished: false
        });
        setShowModal(true);
    };
    const handleOpenEdit = (module: Module) => {
        setEditingModule(module);
        setFormData({
            courseId: module.courseId,
            title: module.title,
            description: module.description || "",
            orderIndex: module.orderIndex,
            isPublished: module.isPublished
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
        if (!formData.courseId) {
            alert("Please select a course.");
            return;
        }
        if (!formData.title.trim()) {
            alert("Please enter module title.");
            return;
        }
        if (formData.orderIndex < 1) {
            alert("Order index must be greater than 0.");
            return;
        }
        try {
            if (editingModule) {
                await updateModule(
                    editingModule.id,
                    formData
                );
                alert("Update Module successfully");
            } else {
                await createModule({
                    ...formData,
                    isPublished: false
                });
                alert("Module created successfully!");
            }
            setShowModal(false);
            setEditingModule(null);
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to save module"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const handleDelete = async (module: Module) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${module.title}"?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteModule(module.id);
            alert("Delete Module successfully");
            await fetchData();
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                alert(
                    error.response?.data?.message ||
                    "Failed to delete module"
                );
            } else {
                alert("Something went wrong");
            }
        }
    };
    const filteredModules = modules
        .filter((module) => module.courseId === selectedCourseId)
        .filter((module) => {
            const keyword = search.toLowerCase().trim();
            if (!keyword) {
                return true;
            }
            return module.title.toLowerCase().includes(keyword);
        })
        .sort((a, b) => a.orderIndex - b.orderIndex);
    const selectedCourse = courses.find(
        (course) => course.id === selectedCourseId
    );
    if (loading) {
        return (
            <div className="student-page">
                <div className="student-loading">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">
                            Loading...
                        </span>
                    </div>
                    <p>Loading modules...</p>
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
                    <h1>Manage Modules</h1>
                    <p>Manage modules for your English courses</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                    disabled={!selectedCourseId}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Module
                </button>
            </div>
            <div className="card mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-6">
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
                        <div className="col-md-6">
                            <label className="form-label">
                                Search Module
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search modules..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {selectedCourse && (
                <div className="alert alert-info mb-4">
                    <i className="bi bi-book me-2"></i>
                    <strong>{selectedCourse.title}</strong>
                    {" - "}
                    {filteredModules.length} module
                    {filteredModules.length !== 1 ? "s" : ""}
                </div>
            )}
            {filteredModules.length === 0 ? (
                <div className="student-empty-state">
                    <i className="bi bi-collection"></i>
                    <h3>No Modules Found</h3>
                    <p>
                        {search
                            ? "No modules match your search."
                            : "This course does not have any modules yet."}
                    </p>
                </div>
            ) : (
                <div className="student-course-grid">
                    {filteredModules.map((module) => (
                        <div
                            className="student-course-card"
                            key={module.id}
                        >
                            <div className="student-course-thumbnail">
                                <div className="student-course-thumbnail-placeholder">
                                    <i className="bi bi-collection-fill"></i>
                                </div>
                                <div className="student-course-level">
                                    Module {module.orderIndex}
                                </div>
                            </div>
                            <div className="student-course-body">
                                <div className="student-course-title-row">
                                    <h3>{module.title}</h3>
                                </div>
                                <p className="student-course-code">
                                    Order: {module.orderIndex}
                                </p>
                                <p className="student-course-description">
                                    {module.description ||
                                        "No description available."}
                                </p>
                                <div className="mb-3">
                                    {module.isPublished ? (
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
                                            handleOpenEdit(module)
                                        }
                                    >
                                        <i className="bi bi-pencil me-1"></i>
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            handleDelete(module)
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
                                    {editingModule
                                        ? "Edit Module"
                                        : "Add Module"}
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
                                                Course
                                            </label>
                                            <select
                                                className="form-select"
                                                name="courseId"
                                                value={formData.courseId}
                                                onChange={handleChange}
                                                disabled={!!editingModule}
                                            >
                                                <option value="">
                                                    Select course
                                                </option>
                                                {courses.map((course) => (
                                                    <option
                                                        key={course.id}
                                                        value={course.id}
                                                    >
                                                        {course.code} -{" "}
                                                        {course.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="col-md-8 mb-3">
                                            <label className="form-label">
                                                Module Title
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="title"
                                                value={formData.title}
                                                onChange={handleChange}
                                                placeholder="Enter module title"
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
                                                rows={4}
                                                placeholder="Enter module description"
                                            ></textarea>
                                        </div>
                                        {!editingModule && (
                                            <div className="col-12">
                                                <div className="alert alert-info">
                                                    <i className="bi bi-info-circle me-2"></i>
                                                    New modules are created as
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
                                        {editingModule
                                            ? "Save Changes"
                                            : "Create Module"}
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
export default LecturerModulePage;