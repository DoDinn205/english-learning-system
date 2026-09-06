import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { verifyResetOtp } from "../../api/auth.api";

function VerifyOtpPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const emailFromState = location.state?.email || "";
    const [email, setEmail] = useState(emailFromState);
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleVerifyOtp = async (
        e: SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await verifyResetOtp(
                email,
                otp
            );

            navigate("/reset-password", {
                state: {
                    email,
                    otp
                }
            });
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Invalid or expired OTP"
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
                            Verify OTP
                        </h2>

                        <p>
                            Enter the 6-digit verification code sent to your email
                        </p>
                    </div>

                    <form onSubmit={handleVerifyOtp}>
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
                                            e.target.value.replace(
                                                /\D/g,
                                                ""
                                            ).slice(0, 6)
                                        )
                                    }
                                    inputMode="numeric"
                                    maxLength={6}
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
                            disabled={
                                loading ||
                                otp.length !== 6
                            }
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>
                                    Verifying...
                                </>
                            ) : (
                                <>
                                    Verify OTP
                                    <i className="bi bi-arrow-right"></i>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="auth-divider">
                        <span>
                            Didn't receive the code?
                        </span>
                    </div>

                    <Link
                        to="/forgot-password"
                        className="auth-switch-btn"
                    >
                        Send OTP Again
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default VerifyOtpPage;