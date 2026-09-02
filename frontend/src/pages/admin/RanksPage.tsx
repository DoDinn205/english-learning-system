import { useEffect, useState } from "react";
import { getRanks, createRank, updateRank, deleteRank, type Rank } from "../../api/rank.api";
function RanksPage() {
    const [ranks, setRanks] = useState<Rank[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [name, setName] = useState("");
    const [minXP, setMinXP] = useState("");
    const [maxXP, setMaxXP] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedRank, setSelectedRank] = useState<Rank | null>(null);
    const [editName, setEditName] = useState("");
    const [editMinXP, setEditMinXP] = useState("");
    const [editMaxXP, setEditMaxXP] = useState("");
    const [updating, setUpdating] = useState(false);
    const [editError, setEditError] = useState("");
    useEffect(() => {
        const fetchRanks = async () => {
            try {
                setLoading(true);
                setError("");
                const response = await getRanks();
                setRanks(response.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load ranks"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchRanks();
    }, []);
    const handleCreateRank = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            setFormError("");
            const response = await createRank({
                name,
                minXP: Number(minXP),
                maxXP: Number(maxXP)
            });
            setRanks([
                ...ranks,
                response.data
            ]);
            setName("");
            setMinXP("");
            setMaxXP("");
            setShowModal(false);
        } catch (error: any) {
            setFormError(
                error.response?.data?.message ||
                "Failed to create rank"
            );
        } finally {
            setSubmitting(false);
        }
    };
    const handleOpenEditModal = (rank: Rank) => {
        setSelectedRank(rank);
        setEditName(rank.name);
        setEditMinXP(rank.minXP.toString());
        setEditMaxXP(rank.maxXP.toString());
        setEditError("");
        setShowEditModal(true);
    };
    const handleUpdateRank = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        if (!selectedRank) {
            return;
        }
        try {
            setUpdating(true);
            setEditError("");
            const response = await updateRank(
                selectedRank.id,
                {
                    name: editName,
                    minXP: Number(editMinXP),
                    maxXP: Number(editMaxXP)
                }
            );
            setRanks(
                ranks.map((rank) =>
                    rank.id === selectedRank.id
                        ? response.data
                        : rank
                )
            );
            setShowEditModal(false);
            setSelectedRank(null);
        } catch (error: any) {
            setEditError(
                error.response?.data?.message ||
                "Failed to update rank"
            );
        } finally {
            setUpdating(false);
        }
    };
    const handleDeleteRank = async (
        rank: Rank
    ) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${rank.name}?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteRank(rank.id);
            setRanks(
                ranks.filter(
                    (item) => item.id !== rank.id
                )
            );
        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Failed to delete rank"
            );
        }
    };
    if (loading) {
        return (
            <div className="text-center mt-5">
                <div
                    className="spinner-border"
                    role="status"
                >
                    <span className="visually-hidden">
                        Loading...
                    </span>
                </div>
            </div>
        );
    }
    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="h2 mb-1">
                        Rank Management
                    </h1>
                    <p className="text-muted mb-0">
                        Manage user ranks and XP ranges
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Rank
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>RANK NAME</th>
                                    <th>MINIMUM XP</th>
                                    <th>MAXIMUM XP</th>
                                    <th>XP RANGE</th>
                                    <th className="text-end">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ranks.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center text-muted"
                                        >
                                            No ranks found
                                        </td>
                                    </tr>
                                ) : (
                                    ranks.map((rank, index) => (
                                        <tr key={rank.id}>
                                            <td>
                                                {index + 1}
                                            </td>
                                            <td>
                                                <strong>
                                                    {rank.name}
                                                </strong>
                                            </td>
                                            <td>
                                                {rank.minXP.toLocaleString()}
                                            </td>
                                            <td>
                                                {rank.maxXP.toLocaleString()}
                                            </td>
                                            <td>
                                                <span className="badge text-bg-light border text-dark">
                                                    {rank.minXP.toLocaleString()}
                                                    {" - "}
                                                    {rank.maxXP.toLocaleString()}
                                                    {" XP"}
                                                </span>
                                            </td>
                                            <td className="text-end">
                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() =>
                                                        handleOpenEditModal(rank)
                                                    }
                                                >
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        handleDeleteRank(rank)
                                                    }
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {showModal && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form onSubmit={handleCreateRank}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Add Rank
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
                                    {formError && (
                                        <div className="alert alert-danger">
                                            {formError}
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Rank Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Minimum XP
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={minXP}
                                            onChange={(e) =>
                                                setMinXP(e.target.value)
                                            }
                                            min="0"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Maximum XP
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={maxXP}
                                            onChange={(e) =>
                                                setMaxXP(e.target.value)
                                            }
                                            min="0"
                                            required
                                        />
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
                                        disabled={submitting}
                                    >
                                        {submitting
                                            ? "Creating..."
                                            : "Create Rank"
                                        }
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            {showEditModal && selectedRank && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form onSubmit={handleUpdateRank}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Rank
                                    </h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() =>
                                            setShowEditModal(false)
                                        }
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {editError && (
                                        <div className="alert alert-danger">
                                            {editError}
                                        </div>
                                    )}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Rank Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editName}
                                            onChange={(e) =>
                                                setEditName(e.target.value)
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Minimum XP
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={editMinXP}
                                            onChange={(e) =>
                                                setEditMinXP(e.target.value)
                                            }
                                            min="0"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Maximum XP
                                        </label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={editMaxXP}
                                            onChange={(e) =>
                                                setEditMaxXP(e.target.value)
                                            }
                                            min="0"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            setShowEditModal(false)
                                        }
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={updating}
                                    >
                                        {updating
                                            ? "Updating..."
                                            : "Update Rank"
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
export default RanksPage;