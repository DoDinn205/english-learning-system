import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../../api/auth.api";

function ForgotPasswordPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleForgotPassword = async (
        e: SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await forgotPassword(email);

            navigate("/verify-otp", {
                state: {
                    email
                }
            });
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Failed to send OTP"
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
                            Forgot Password
                        </h2>

                        <p>
                            Enter your email to receive a verification code
                        </p>
                    </div>

                    <form onSubmit={handleForgotPassword}>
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

                        {error && (
                            <div className="auth-alert auth-alert-error">
                                <i className="bi bi-exclamation-circle"></i>

                                <span>
                                    {error}
                                </span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Sending OTP...
                                </>
                            ) : (
                                <>
                                    Send OTP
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

export default ForgotPasswordPage;