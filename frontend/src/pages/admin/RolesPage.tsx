import { useEffect, useState } from "react";

import { getRoles, createRole, updateRole, deleteRole, type Role } from "../../api/role.api";

function RolesPage() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [roleName, setRoleName] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [editRoleName, setEditRoleName] = useState("");
    const [updating, setUpdating] = useState(false);
    const [editError, setEditError] = useState("");

    const fetchRoles = async () => {
        try {
            setLoading(true);
            const response = await getRoles();
            setRoles(response.data);
        } catch (error: any) {
            setError(
                error.response?.data?.message ||
                "Failed to get roles"
            );
        } finally {
            setLoading(false);
        }
    };
    const handleCreateRole = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            setFormError("");
            const response = await createRole({
                name: roleName
            });
            setRoles([
                response.data,
                ...roles
            ]);
            setRoleName("");
            setShowModal(false);
        } catch (error: any) {
            setFormError(
                error.response?.data?.message ||
                "Failed to create role"
            );
        } finally {
            setSubmitting(false);
        }
    };
    const handleOpenEditModal = (role: Role) => {
        setSelectedRole(role);
        setEditRoleName(role.name);
        setEditError("");
        setShowEditModal(true);
    };
    const handleUpdateRole = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedRole) {
            return;
        }
        try {
            setUpdating(true);
            setEditError("");
            const response = await updateRole(
                selectedRole.id,
                {
                    name: editRoleName
                }
            );
            setRoles(
                roles.map((role) =>
                    role.id === selectedRole.id
                        ? response.data
                        : role
                )
            );
            setShowEditModal(false);
            setSelectedRole(null);
        } catch (error: any) {
            setEditError(
                error.response?.data?.message ||
                "Failed to update role"
            );
        } finally {
            setUpdating(false);
        }
    };
    const handleDeleteRole = async (role: Role) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete role ${role.name}?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteRole(role.id);
            setRoles(
                roles.filter(
                    (item) => item.id !== role.id
                )
            );
        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Failed to delete role"
            );
        }
    };
    useEffect(() => { fetchRoles(); }, []);
    if (loading) {
        return (
            <div>
                Loading...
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
                    <h2>
                        Role Management
                    </h2>
                    <p className="text-muted mb-0">
                        Manage system roles
                    </p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Role
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>
                                        STT
                                    </th>
                                    <th>
                                        Role Name
                                    </th>
                                    <th>
                                        Created At
                                    </th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {roles.map(
                                    (role, index) => (
                                        <tr
                                            key={role.id}
                                        >
                                            <td>
                                                {index + 1}
                                            </td>
                                            <td>
                                                <span className="badge text-bg-primary">
                                                    {role.name}
                                                </span>
                                            </td>
                                            <td>
                                                {new Date(
                                                    role.createdAt
                                                ).toLocaleString()}
                                            </td>
                                            <td className="text-end">
                                                <button
                                                    className="btn btn-sm btn-outline-primary me-2" onClick={() => handleOpenEditModal(role)}>
                                                    <i className="bi bi-pencil"></i>
                                                </button>
                                                <button
                                                    className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteRole(role)}                                              >
                                                    <i className="bi bi-trash"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    )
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
                            <form onSubmit={handleCreateRole}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Add Role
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
                                            Role Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={roleName}
                                            onChange={(e) =>
                                                setRoleName(
                                                    e.target.value
                                                )
                                            }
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
                                            : "Create Role"
                                        }
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            {showEditModal && selectedRole && (
                <div
                    className="modal d-block"
                    tabIndex={-1}
                >
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <form onSubmit={handleUpdateRole}>
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Edit Role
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
                                            Role Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editRoleName}
                                            onChange={(e) =>
                                                setEditRoleName(
                                                    e.target.value
                                                )
                                            }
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
                                            : "Update Role"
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

export default RolesPage;