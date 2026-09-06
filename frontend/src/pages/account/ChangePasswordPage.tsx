import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { changePassword } from "../../api/auth.api";


const ChangePasswordPage = () => {
    const navigate = useNavigate();

    const [currentPassword, setCurrentPassword] =
        useState("");

    const [newPassword, setNewPassword] =
        useState("");

    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (newPassword !== confirmPassword) {
            setError(
                "New password and confirm password do not match"
            );
            return;
        }

        try {
            setLoading(true);
            await changePassword({
                currentPassword,
                newPassword,
                confirmPassword
            }

            );

            setSuccess(
                "Password changed successfully"
            );

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error: any) {
            console.error(
                "Change password error:",
                error.response?.data
            );

            setError(
                error.response?.data?.message ||
                "Unable to change password"
            );
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="change-password-page">

            <div className="change-password-container">

                <div className="change-password-header">

                    <button
                        type="button"
                        className="back-button"
                        onClick={handleCancel}
                    >
                        <i className="bi bi-arrow-left"></i>
                        Back
                    </button>

                    <h1>Change Password</h1>

                    <p>
                        Update your password to keep
                        your account secure.
                    </p>

                </div>

                <div className="change-password-card">

                    {error && (
                        <div className="password-alert error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="password-alert success">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label>
                                Current Password
                            </label>

                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(event) =>
                                    setCurrentPassword(
                                        event.target.value
                                    )
                                }
                                placeholder="Enter your current password"
                            />

                        </div>

                        <div className="form-group">

                            <label>
                                New Password
                            </label>

                            <input
                                type="password"
                                value={newPassword}
                                onChange={(event) =>
                                    setNewPassword(
                                        event.target.value
                                    )
                                }
                                placeholder="Enter your new password"
                            />

                        </div>

                        <div className="form-group">

                            <label>
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(event) =>
                                    setConfirmPassword(
                                        event.target.value
                                    )
                                }
                                placeholder="Confirm your new password"
                            />

                        </div>

                        <div className="change-password-actions">

                            <button
                                type="button"
                                className="cancel-password-button"
                                onClick={handleCancel}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-password-button"
                                disabled={loading}
                            >
                                {loading
                                    ? "Changing..."
                                    : "Change Password"}
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default ChangePasswordPage;