import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../api/auth.api";

function ResetPasswordPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const emailFromState = location.state?.email || "";
    const otpFromState = location.state?.otp || "";
    const [email, setEmail] = useState(emailFromState);
    const [otp, setOtp] = useState(otpFromState);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleResetPassword = async (
        e: SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (newPassword.length < 6) {
            setError(
                "Password must be at least 6 characters"
            );
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await resetPassword(
                email,
                otp,
                newPassword,
                confirmPassword
            );

            setSuccess(
                "Password reset successfully. Redirecting to login..."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to reset password"
                );
            } else {
                setError(
                    "Something went wrong"
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-brand">
                <div className="auth-brand-content">
                    <div className="auth-logo">
                        <i className="bi bi-mortarboard-fill"></i>
                    </div>

                    <h1>
                        English Learning
                    </h1>

                    <span className="auth-system">
                        LEARNING MANAGEMENT SYSTEM
                    </span>

                    <p>
                        Learn English smarter.
                        Track your progress.
                        Achieve your goals.
                    </p>

                    <div className="auth-features">
                        <div className="auth-feature">
                            <i className="bi bi-book"></i>
                            <span>
                                Interactive Learning
                            </span>
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-bar-chart-line"></i>
                            <span>
                                Track Your Progress
                            </span>
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-trophy"></i>
                            <span>
                                Earn XP & Achievements
                            </span>
                        </div>
                    </div>
                </div>

                <div className="auth-brand-footer">
                    © 2026 English Learning System
                </div>
            </div>

            <div className="auth-form-side">
                <div className="auth-card">
                    <div className="auth-card-header">
                        <h2>
                            Reset Password
                        </h2>

                        <p>
                            Create a new password for your account
                        </p>
                    </div>

                    <form onSubmit={handleResetPassword}>
                        <div className="auth-form-group">
                            <label>
                                Email Address
                            </label>

                            <div className="auth-input-wrapper">
                                <i className="bi bi-envelope"></i>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form-group">
                            <label>
                                Verification Code
                            </label>

                            <div className="auth-input-wrapper">
                                <i className="bi bi-shield-lock"></i>

                                <input
                                    type="text"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) =>
                                        setOtp(
                                            e.target.value
                                                .replace(
                                                    /\D/g,
                                                    ""
                                                )
                                                .slice(
                                                    0,
                                                    6
                                                )
                                        )
                                    }
                                    inputMode="numeric"
                                    maxLength={6}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form-group">
                            <label>
                                New Password
                            </label>

                            <div className="auth-input-wrapper">
                                <i className="bi bi-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form-group">
                            <label>
                                Confirm New Password
                            </label>

                            <div className="auth-input-wrapper">
                                <i className="bi bi-lock-fill"></i>

                                <input
                                    type="password"
                                    placeholder="Confirm new password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="auth-alert auth-alert-error">
                                <i className="bi bi-exclamation-circle"></i>

                                <span>
                                    {error}
                                </span>
                            </div>
                        )}

                        {success && (
                            <div className="auth-alert auth-alert-success">
                                <i className="bi bi-check-circle"></i>

                                <span>
                                    {success}
                                </span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={
                                loading ||
                                otp.length !== 6
                            }
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Resetting Password...
                                </>
                            ) : (
                                <>
                                    Reset Password
                                    <i className="bi bi-arrow-right"></i>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>
                            Remember your password?
                        </span>
                    </div>

                    <Link
                        to="/login"
                        className="auth-switch-btn"
                    >
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ResetPasswordPage;