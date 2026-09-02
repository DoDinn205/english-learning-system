import { useEffect, useState } from "react";
import { createLesson, deleteLesson, getLessons, updateLesson, type Lesson, type CreateLessonData } from "../../api/lesson.api";
import { getModules, type Module } from "../../api/module.api";

function LessonsPage() {
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [modules, setModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
    const [formData, setFormData] = useState<CreateLessonData>({
        moduleId: "",
        title: "",
        description: "",
        content: "",
        orderIndex: 0,
        isPublished: false
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [lessonsResponse, modulesResponse] = await Promise.all([
                getLessons(),
                getModules()
            ]);
            setLessons(lessonsResponse.data);
            setModules(modulesResponse.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load lessons");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenCreate = () => {
        setEditingLesson(null);
        setFormData({
            moduleId: modules.length > 0 ? modules[0].id : "",
            title: "",
            description: "",
            content: "",
            orderIndex: 0,
            isPublished: false
        });
        setShowModal(true);
    };

    const handleOpenEdit = (lesson: Lesson) => {
        setEditingLesson(lesson);
        setFormData({
            moduleId: lesson.moduleId,
            title: lesson.title,
            description: lesson.description,
            content: lesson.content,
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
        const {
            name,
            value,
            type
        } = e.target;
        let newValue: string | number | boolean = value;
        if (type === "checkbox") {
            newValue = (e.target as HTMLInputElement).checked;
        }
        if (name === "orderIndex") {
            newValue = Number(value);
        }
        setFormData({
            ...formData,
            [name]: newValue
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingLesson) {
                await updateLesson(
                    editingLesson.id,
                    formData
                );
                alert("Update Lesson successfully");
            } else {
                await createLesson(
                    formData
                );
                alert("Create Lesson successfully");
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
            "Are you sure you want to delete this Lesson?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteLesson(id);
            alert("Delete Lesson successfully");
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Lesson"
            );
        }
    };

    const getModuleTitle = (
        moduleId: string
    ) => {
        const module = modules.find(
            (item) => item.id === moduleId
        );
        return module?.title || "-";
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Lesson Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage learning lessons
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Lesson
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
                                            Module
                                        </th>
                                        <th>
                                            Title
                                        </th>
                                        <th>
                                            Description
                                        </th>
                                        <th>
                                            Order Index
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
                                    {lessons.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="text-center text-muted py-4"
                                            >
                                                No Lessons found
                                            </td>
                                        </tr>
                                    ) : (
                                        lessons.map(
                                            (lesson, index) => (
                                                <tr
                                                    key={lesson.id}
                                                >
                                                    <td>
                                                        {index + 1}
                                                    </td>

                                                    <td>
                                                        <span className="fw-semibold">
                                                            {getModuleTitle(
                                                                lesson.moduleId
                                                            )}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {lesson.title}
                                                    </td>
                                                    <td className="text-muted">
                                                        {lesson.description || "-"}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {lesson.orderIndex}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {lesson.isPublished ? (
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
                                                                    lesson
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    lesson.id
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
                                onSubmit={handleSubmit}
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {editingLesson
                                            ? "Edit Lesson"
                                            : "Add Lesson"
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
                                        <div className="col-md-8 mb-3">
                                            <label className="form-label">
                                                Module
                                            </label>
                                            <select
                                                className="form-select"
                                                name="moduleId"
                                                value={formData.moduleId}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">
                                                    Select Module
                                                </option>
                                                {modules.map(
                                                    (module) => (
                                                        <option
                                                            key={module.id}
                                                            value={module.id}
                                                        >
                                                            {module.title}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                        <div className="col-md-4 mb-3">
                                            <label className="form-label">
                                                Order Index
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                className="form-control"
                                                name="orderIndex"
                                                value={formData.orderIndex}
                                                onChange={handleChange}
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
                                            value={formData.title}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Description
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="description"
                                            rows={3}
                                            value={formData.description || ""}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Lesson Content
                                        </label>
                                        <textarea
                                            className="form-control"
                                            name="content"
                                            rows={8}
                                            value={formData.content || ""}
                                            onChange={handleChange}
                                            placeholder="Enter lesson content..."
                                        />
                                    </div>
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            name="isPublished"
                                            checked={formData.isPublished}
                                            onChange={handleChange}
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
                                        {editingLesson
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

export default LessonsPage;