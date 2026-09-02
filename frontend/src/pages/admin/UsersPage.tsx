import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser, type User } from "../../api/user.api";
import { getRoles, type Role } from "../../api/role.api";
import { getMedia, type Media } from "../../api/media.api";

function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [roles, setRoles] = useState<Role[]>([]);
    const [medias, setMedias] = useState<Media[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [roleId, setRoleId] = useState("");
    const [avatarMediaId, setAvatarMediaId] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [editFullName, setEditFullName] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editRoleId, setEditRoleId] = useState("");
    const [editStatus, setEditStatus] = useState("");
    const [editAvatarMediaId, setEditAvatarMediaId] = useState("");
    const [updating, setUpdating] = useState(false);
    const [editError, setEditError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");
                const [
                    usersResponse,
                    rolesResponse,
                    mediaResponse
                ] = await Promise.all([
                    getUsers(),
                    getRoles(),
                    getMedia()
                ]);
                setUsers(usersResponse.data);
                setRoles(rolesResponse.data);
                setMedias(mediaResponse.data);
            } catch (error: any) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load data"
                );
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getRoleName = (roleId: string) => {
        const role = roles.find(
            (role) => role.id === roleId
        );
        return role?.name || "Unknown";
    };

    const getMediaById = (
        mediaId: string | null
    ) => {
        if (!mediaId) {
            return null;
        }
        return medias.find(
            (media) => media.id === mediaId
        );
    };

    const handleCreateUser = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            setFormError("");
            const response = await createUser({
                fullName,
                email,
                password,
                roleId,
                avatarMediaId: avatarMediaId || null
            });
            setUsers([
                response.data,
                ...users
            ]);
            setFullName("");
            setEmail("");
            setPassword("");
            setRoleId("");
            setAvatarMediaId("");
            setShowModal(false);
        } catch (error: any) {
            setFormError(
                error.response?.data?.message ||
                "Failed to create user"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleOpenEditModal = (
        user: User
    ) => {
        setSelectedUser(user);
        setEditFullName(user.fullName);
        setEditEmail(user.email);
        setEditRoleId(user.roleId);
        setEditStatus(user.status);
        setEditAvatarMediaId(
            user.avatarMediaId || ""
        );
        setEditError("");
        setShowEditModal(true);
    };

    const handleUpdateUser = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        if (!selectedUser) {
            return;
        }
        try {
            setUpdating(true);
            setEditError("");
            const response = await updateUser(
                selectedUser.id,
                {
                    fullName: editFullName,
                    email: editEmail,
                    roleId: editRoleId,
                    status: editStatus,
                    avatarMediaId:
                        editAvatarMediaId || null
                }
            );
            setUsers(
                users.map((user) =>
                    user.id === selectedUser.id
                        ? response.data
                        : user
                )
            );
            setShowEditModal(false);
            setSelectedUser(null);
        } catch (error: any) {
            setEditError(
                error.response?.data?.message ||
                "Failed to update user"
            );
        } finally {
            setUpdating(false);
        }
    };

    const handleDeleteUser = async (
        user: User
    ) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${user.fullName}?`
        );
        if (!confirmed) {
            return;
        }
        try {
            await deleteUser(user.id);
            setUsers(
                users.filter(
                    (item) => item.id !== user.id
                )
            );
        } catch (error: any) {
            alert(
                error.response?.data?.message ||
                "Failed to delete user"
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
                        Users Management
                    </h1>
                    <p className="text-muted mb-0">
                        Manage system users
                    </p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)}
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add User
                </button>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Avatar</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>Total XP</th>
                                    <th className="text-end">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(
                                    (user, index) => {
                                        const avatar =
                                            getMediaById(
                                                user.avatarMediaId
                                            );
                                        return (
                                            <tr key={user.id}>
                                                <td>
                                                    {index + 1}
                                                </td>
                                                <td>
                                                    {avatar ? (
                                                        <img
                                                            src={
                                                                avatar.fileUrl
                                                            }
                                                            alt={
                                                                user.fullName
                                                            }
                                                            width="45"
                                                            height="45"
                                                            className="rounded-circle object-fit-cover"
                                                        />
                                                    ) : (
                                                        <div
                                                            className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
                                                            style={{
                                                                width: "45px",
                                                                height: "45px"
                                                            }}
                                                        >
                                                            <i className="bi bi-person"></i>
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="fw-semibold">
                                                    {user.fullName}
                                                </td>
                                                <td>
                                                    {user.email}
                                                </td>
                                                <td>
                                                    <span className="badge text-bg-primary">
                                                        {getRoleName(
                                                            user.roleId
                                                        )}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span
                                                        className={
                                                            user.status ===
                                                                "ACTIVE"
                                                                ? "badge text-bg-success"
                                                                : user.status ===
                                                                    "BANNED"
                                                                    ? "badge text-bg-danger"
                                                                    : "badge text-bg-secondary"
                                                        }
                                                    >
                                                        {user.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    {user.totalXP}
                                                </td>
                                                <td className="text-end">
                                                    <button
                                                        className="btn btn-sm btn-outline-primary me-2"
                                                        onClick={() =>
                                                            handleOpenEditModal(
                                                                user
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>
                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            handleDeleteUser(
                                                                user
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    }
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
                            <form
                                onSubmit={
                                    handleCreateUser
                                }
                            >
                                <div className="modal-header">
                                    <h5 className="modal-title">
                                        Add User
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
                                            Avatar
                                        </label>
                                        <select
                                            className="form-select"
                                            value={
                                                avatarMediaId
                                            }
                                            onChange={(e) =>
                                                setAvatarMediaId(
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="">
                                                No avatar
                                            </option>
                                            {medias
                                                .filter((media) =>
                                                    media.mimeType.startsWith(
                                                        "image/"
                                                    )
                                                )
                                                .map((media) => (
                                                    <option
                                                        key={
                                                            media.id
                                                        }
                                                        value={
                                                            media.id
                                                        }
                                                    >
                                                        {
                                                            media.fileName
                                                        }
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                    {avatarMediaId &&
                                        getMediaById(
                                            avatarMediaId
                                        ) && (
                                            <div className="mb-3 text-center">
                                                <img
                                                    src={
                                                        getMediaById(
                                                            avatarMediaId
                                                        )?.fileUrl
                                                    }
                                                    alt="Avatar preview"
                                                    width="100"
                                                    height="100"
                                                    className="rounded-circle object-fit-cover"
                                                />
                                            </div>
                                        )}
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={fullName}
                                            onChange={(e) =>
                                                setFullName(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Password
                                        </label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(
                                                    e.target.value
                                                )
                                            }
                                            minLength={6}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">
                                            Role
                                        </label>
                                        <select
                                            className="form-select"
                                            value={roleId}
                                            onChange={(e) =>
                                                setRoleId(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >
                                            <option value="">
                                                Select role
                                            </option>
                                            {roles.map(
                                                (role) => (
                                                    <option
                                                        key={
                                                            role.id
                                                        }
                                                        value={
                                                            role.id
                                                        }
                                                    >
                                                        {
                                                            role.name
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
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
                                        disabled={
                                            submitting
                                        }
                                    >
                                        {submitting
                                            ? "Creating..."
                                            : "Create User"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {showEditModal &&
                selectedUser && (
                    <div
                        className="modal d-block"
                        tabIndex={-1}
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <form
                                    onSubmit={
                                        handleUpdateUser
                                    }
                                >
                                    <div className="modal-header">
                                        <h5 className="modal-title">
                                            Edit User
                                        </h5>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={() =>
                                                setShowEditModal(
                                                    false
                                                )
                                            }
                                        ></button>
                                    </div>
                                    <div className="modal-body">
                                        {editError && (
                                            <div className="alert alert-danger">
                                                {
                                                    editError
                                                }
                                            </div>
                                        )}
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Avatar
                                            </label>
                                            <select
                                                className="form-select"
                                                value={
                                                    editAvatarMediaId
                                                }
                                                onChange={(e) =>
                                                    setEditAvatarMediaId(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                            >
                                                <option value="">
                                                    No avatar
                                                </option>
                                                {medias
                                                    .filter(
                                                        (
                                                            media
                                                        ) =>
                                                            media.mimeType.startsWith(
                                                                "image/"
                                                            )
                                                    )
                                                    .map(
                                                        (
                                                            media
                                                        ) => (
                                                            <option
                                                                key={
                                                                    media.id
                                                                }
                                                                value={
                                                                    media.id
                                                                }
                                                            >
                                                                {
                                                                    media.fileName
                                                                }
                                                            </option>
                                                        )
                                                    )}
                                            </select>
                                        </div>
                                        {editAvatarMediaId &&
                                            getMediaById(
                                                editAvatarMediaId
                                            ) && (
                                                <div className="mb-3 text-center">
                                                    <img
                                                        src={
                                                            getMediaById(
                                                                editAvatarMediaId
                                                            )
                                                                ?.fileUrl
                                                        }
                                                        alt="Avatar preview"
                                                        width="100"
                                                        height="100"
                                                        className="rounded-circle object-fit-cover"
                                                    />
                                                </div>
                                            )}
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={
                                                    editFullName
                                                }
                                                onChange={(e) =>
                                                    setEditFullName(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                value={
                                                    editEmail
                                                }
                                                onChange={(e) =>
                                                    setEditEmail(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Role
                                            </label>
                                            <select
                                                className="form-select"
                                                value={
                                                    editRoleId
                                                }
                                                onChange={(e) =>
                                                    setEditRoleId(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                                required
                                            >
                                                {roles.map(
                                                    (
                                                        role
                                                    ) => (
                                                        <option
                                                            key={
                                                                role.id
                                                            }
                                                            value={
                                                                role.id
                                                            }
                                                        >
                                                            {
                                                                role.name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Status
                                            </label>
                                            <select
                                                className="form-select"
                                                value={
                                                    editStatus
                                                }
                                                onChange={(e) =>
                                                    setEditStatus(
                                                        e.target
                                                            .value
                                                    )
                                                }
                                            >
                                                <option value="ACTIVE">
                                                    ACTIVE
                                                </option>
                                                <option value="INACTIVE">
                                                    INACTIVE
                                                </option>
                                                <option value="BANNED">
                                                    BANNED
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={() =>
                                                setShowEditModal(
                                                    false
                                                )
                                            }
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={
                                                updating
                                            }
                                        >
                                            {updating
                                                ? "Updating..."
                                                : "Update User"}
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

export default UsersPage;