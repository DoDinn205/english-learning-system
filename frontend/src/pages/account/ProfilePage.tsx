import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, updateCurrentUser, type User } from "../../api/user.api";
import { uploadMedia } from "../../api/media.api";

const API_BASE_URL = "http://localhost:3000";

const ProfilePage = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [user, setUser] = useState<User | null>(null);
    const [fullName, setFullName] = useState("");
    const [selectedFile, setSelectedFile] =
        useState<File | null>(null);
    const [previewUrl, setPreviewUrl] =
        useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    useEffect(() => {
        fetchProfile();
    }, []);
    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await getCurrentUser();
            const userData = response.data;
            setUser(userData);
            setFullName(userData.fullName);
            if (userData.avatar?.fileUrl) {
                setPreviewUrl(
                    `${API_BASE_URL}${userData.avatar.fileUrl}`
                );
            }
        } catch (error) {
            console.error(error);
            setError(
                "Unable to load profile information"
            );
        } finally {
            setLoading(false);
        }
    };
    const handleChooseAvatar = () => {
        fileInputRef.current?.click();
    };
    const handleFileChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setError(
                "Please select an image file"
            );
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setError(
                "Image size must not exceed 10MB"
            );
            return;
        }
        setSelectedFile(file);
        const objectUrl =
            URL.createObjectURL(file);
        setPreviewUrl(objectUrl);
        setError("");
    };
    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");
            setSuccess("");
            let avatarMediaId =
                user?.avatarMediaId ?? null;
            if (selectedFile) {
                const uploadResponse =
                    await uploadMedia(selectedFile);
                avatarMediaId =
                    uploadResponse.data.id;
            }


            await updateCurrentUser({
                fullName,
                avatarMediaId
            });

            const profileResponse = await getCurrentUser();

            const updatedUser = profileResponse.data;

            console.log("Updated user:", updatedUser);

            setUser(updatedUser);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...JSON.parse(
                        localStorage.getItem("user") || "{}"
                    ),
                    ...updatedUser
                })
            );

            window.dispatchEvent(
                new Event("userUpdated")
            );

            setSelectedFile(null);

            setSuccess("Profile updated successfully");
        } catch (error) {
            console.error(error);
            setError(
                "Unable to update profile"
            );
        } finally {
            setSaving(false);
        }
    };
    if (loading) {
        return (
            <div className="profile-page">
                <div className="profile-loading">
                    Loading profile...
                </div>
            </div>
        );
    }
    return (
        <div className="profile-page">
            <div className="profile-container">
                <div className="profile-header">
                    <div>
                        <h1>My Profile</h1>
                        <p>
                            Manage your personal
                            information and account settings.
                        </p>
                    </div>
                </div>
                {error && (
                    <div className="profile-alert error">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="profile-alert success">
                        {success}
                    </div>
                )}
                <div className="profile-card">
                    <div className="profile-avatar-section">
                        <div className="profile-avatar">
                            {previewUrl ? (
                                <img
                                    src={previewUrl}
                                    alt="Avatar"
                                />
                            ) : (
                                <span>
                                    {fullName
                                        ?.charAt(0)
                                        ?.toUpperCase()}
                                </span>
                            )}
                        </div>
                        <div className="profile-avatar-info">
                            <h3>Profile Picture</h3>
                            <p>
                                JPG, PNG or WEBP.
                                Maximum size 10MB.
                            </p>
                            <button
                                type="button"
                                className="change-avatar-button"
                                onClick={
                                    handleChooseAvatar
                                }
                            >
                                Change Avatar
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".jpg,.jpeg,.png,.webp"
                                hidden
                                onChange={
                                    handleFileChange
                                }
                            />
                        </div>
                    </div>
                    <div className="profile-form">
                        <div className="form-group">
                            <label>
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(event) =>
                                    setFullName(
                                        event.target.value
                                    )
                                }
                                placeholder="Enter your full name"
                            />
                        </div>
                        <div className="form-group">
                            <label>
                                Email
                            </label>
                            <input
                                type="email"
                                value={user?.email || ""}
                                disabled
                            />
                            <span className="form-hint">
                                Email cannot be changed.
                            </span>
                        </div>
                        <div className="profile-actions">
                            <button
                                className="save-profile-button"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="security-card">
                    <div>
                        <h2>
                            Security
                        </h2>
                        <p>
                            Manage your password
                            and account security.
                        </p>
                    </div>
                    <button
                        className="change-password-button"
                        onClick={() => {
                            const storedUser = JSON.parse(
                                localStorage.getItem("user") || "{}"
                            );

                            const role = storedUser.role;

                            const changePasswordPath =
                                role === "ADMIN"
                                    ? "/admin/change-password"
                                    : role === "LECTURER"
                                        ? "/lecturer/change-password"
                                        : "/student/change-password";

                            navigate(changePasswordPath);
                        }}
                    >
                        Change Password
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;