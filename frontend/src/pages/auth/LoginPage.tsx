import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { login } from "../../api/auth.api";

import "../../styles/auth.css";

function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const redirectByRole = (
        role: string
    ) => {
        if (role === "ADMIN") {
            navigate("/admin");
            return;
        }

        if (role === "LECTURER") {
            navigate("/lecturer");
            return;
        }

        if (role === "STUDENT") {
            navigate("/student");
            return;
        }

        setError("Invalid user role");
    };

    const handleLogin = async (
        e: SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await login(
                email,
                password
            );

            const { accessToken, user } = response;

            localStorage.setItem(
                "accessToken",
                accessToken
            );

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            const from = location.state?.from;

            if (from) {
                navigate(from);
                return;
            }

            redirectByRole(user.role);

        } catch (error: unknown) {

            if (axios.isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Login failed"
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

            {/* LEFT SIDE */}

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


            {/* RIGHT SIDE */}

            <div className="auth-form-side">

                <div className="auth-card">

                    <div className="auth-card-header">

                        <h2>
                            Welcome back
                        </h2>

                        <p>
                            Sign in to continue your learning journey
                        </p>

                    </div>


                    <form onSubmit={handleLogin}>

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
                                Password
                            </label>

                            <div className="auth-input-wrapper">

                                <i className="bi bi-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                        </div>

                        <div className="auth-forgot-password">
                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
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

                                    Logging in...
                                </>
                            ) : (
                                <>
                                    Sign In

                                    <i className="bi bi-arrow-right"></i>
                                </>
                            )}

                        </button>

                    </form>


                    <div className="auth-divider">

                        <span>
                            New to English Learning?
                        </span>

                    </div>


                    <Link
                        to="/register"
                        className="auth-switch-btn"
                    >
                        Create an account
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default LoginPage;