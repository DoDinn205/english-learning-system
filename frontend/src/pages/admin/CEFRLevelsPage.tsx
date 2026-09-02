import { useEffect, useState } from "react";
import { createCEFRLevel, deleteCEFRLevel, getCEFRLevels, updateCEFRLevel, type CEFRLevel, type CreateCEFRLevelData } from "../../api/cefrLevel.api";

function CEFRLevelsPage() {
    const [levels, setLevels] = useState<CEFRLevel[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editingLevel, setEditingLevel] = useState<CEFRLevel | null>(null);
    const [formData, setFormData] = useState<CreateCEFRLevelData>({
        code: "A1",
        name: "",
        description: ""
    });

    const fetchLevels = async () => {
        try {
            setLoading(true);
            const response = await getCEFRLevels();
            setLevels(response.data);
        } catch (error) {
            console.error("Failed to fetch CEFR Levels:", error);
            alert("Failed to load CEFR Levels");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLevels();
    }, []);

    const handleOpenCreate = () => {
        setEditingLevel(null);
        setFormData({
            code: "A1",
            name: "",
            description: ""
        });
        setShowModal(true);
    };

    const handleOpenEdit = (level: CEFRLevel) => {
        setEditingLevel(level);
        setFormData({
            code: level.code,
            name: level.name,
            description: level.description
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
            value
        } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();
        try {
            if (editingLevel) {
                await updateCEFRLevel(
                    editingLevel.id,
                    formData
                );
                alert("Update CEFR Level successfully");
            } else {
                await createCEFRLevel(
                    formData
                );
                alert("Create CEFR Level successfully");
            }
            setShowModal(false);
            fetchLevels();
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
            "Are you sure you want to delete this CEFR Level?"
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteCEFRLevel(id);
            alert("Delete CEFR Level successfully");
            fetchLevels();
        } catch (error: any) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Failed to delete CEFR Level"
            );
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="h2 mb-1">
                        CEFR Level Management
                    </h3>
                    <p className="text-muted mb-0">
                        Manage English proficiency levels
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={handleOpenCreate}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add CEFR Level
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
                                            Name
                                        </th>
                                        <th>
                                            Description
                                        </th>
                                        <th className="text-end">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {levels.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="text-center text-muted py-4"
                                            >
                                                No CEFR Levels found
                                            </td>
                                        </tr>
                                    ) : (
                                        levels.map(
                                            (level, index) => (
                                                <tr
                                                    key={level.id}
                                                >
                                                    <td>
                                                        {index + 1}
                                                    </td>
                                                    <td>
                                                        <span className="badge text-bg-primary">
                                                            {level.code}
                                                        </span>
                                                    </td>
                                                    <td className="fw-semibold">
                                                        {level.name}
                                                    </td>
                                                    <td className="text-muted">
                                                        {level.description || "-"}
                                                    </td>
                                                    <td className="text-end">
                                                        <button
                                                            className="btn btn-sm btn-outline-primary me-2"
                                                            onClick={() =>
                                                                handleOpenEdit(
                                                                    level
                                                                )
                                                            }
                                                        >
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    level.id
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
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form
                                onSubmit={
                                    handleSubmit
                                }
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        {editingLevel
                                            ? "Edit CEFR Level"
                                            : "Add CEFR Level"
                                        }
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowModal(
                                                false
                                            )
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Code
                                        </label>
                                        <select
                                            className="form-select"
                                            name="code"
                                            value={
                                                formData.code
                                            }
                                            onChange={
                                                handleChange
                                            }
                                        >
                                            <option value="A1">
                                                A1
                                            </option>

                                            <option value="A2">
                                                A2
                                            </option>

                                            <option value="B1">
                                                B1
                                            </option>

                                            <option value="B2">
                                                B2
                                            </option>

                                            <option value="C1">
                                                C1
                                            </option>

                                            <option value="C2">
                                                C2
                                            </option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            value={
                                                formData.name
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
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-light"
                                        onClick={() =>
                                            setShowModal(
                                                false
                                            )
                                        }
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        {editingLevel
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

export default CEFRLevelsPage;