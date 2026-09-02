import { useEffect, useState } from "react";
import { createModule, deleteModule, getModules, updateModule, type Module, type CreateModuleData } from "../../api/module.api";
import { getCourses, type Course } from "../../api/course.api";

function ModulesPage() {
    const [modules, setModules] = useState<Module[]>([]);
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingModule, setEditingModule] = useState<Module | null>(null);
    const [formData, setFormData] = useState<CreateModuleData>({
        courseId: "",
        title: "",
        description: "",
        orderIndex: 0,
        isPublished: false
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [modulesResponse, coursesResponse] = await Promise.all([
                getModules(),
                getCourses()
            ]);
            setModules(modulesResponse.data);
            setCourses(coursesResponse.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load modules");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenCreate = () => {
        setEditingModule(null);
        setFormData({
            courseId: courses.length > 0 ? courses[0].id : "",
            title: "",
            description: "",
            orderIndex: 0,
            isPublished: false
        });
        setShowModal(true);
    };

    const handleOpenEdit = (module: Module) => {
        setEditingModule(module);
        setFormData({
            courseId: module.courseId,
            title: module.title,
            description: module.description,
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
            if (editingModule) {
                await updateModule(
                    editingModule.id,
                    formData
                );
                alert("Update Module successfully");
            } else {
                await createModule(
                    formData
                );
                alert("Create Module successfully");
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
            "Are you sure you want to delete this Module?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteModule(id);
            alert("Delete Module successfully");
            fetchData();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete Module"
            );
        }
    };

    const getCourseTitle = (
        courseId: string
    ) => {
        const course = courses.find(
            (item) => item.id === courseId
        );
        return course?.title || "-";
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        Module Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage learning modules
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Module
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
                                            Course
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
                                    {modules.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="text-center text-muted py-4"
                                            >
                                                No Modules found
                                            </td>
                                        </tr>
                                    ) : (
                                        modules.map(
                                            (module, index) => (
                                                <tr
                                                    key={module.id}
                                                >
                                                    <td>
                                                        {index + 1}
                                                    </td>
                                                    <td>
                                                        <span className="fw-semibold">
                                                            {getCourseTitle(
                                                                module.courseId
                                                            )}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {module.title}
                                                    </td>
                                                    <td className="text-muted">
                                                        {module.description || "-"}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {module.orderIndex}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {module.isPublished ? (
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
                                                                    module
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    module.id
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
                                        {editingModule
                                            ? "Edit Module"
                                            : "Add Module"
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
                                                Course
                                            </label>
                                            <select
                                                className="form-select"
                                                name="courseId"
                                                value={
                                                    formData.courseId
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                required
                                            >
                                                <option value="">
                                                    Select Course
                                                </option>
                                                {courses.map(
                                                    (course) => (
                                                        <option
                                                            key={course.id}
                                                            value={course.id}
                                                        >
                                                            {course.code} - {course.title}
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
                                                value={
                                                    formData.orderIndex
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
                                        {editingModule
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

export default ModulesPage;