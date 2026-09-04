import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../../api/auth.api";

import "../../styles/auth.css";

function RegisterPage() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] =
        useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (
        e: SyntheticEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError(
                "Passwords do not match"
            );

            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await register({
                fullName,
                email,
                password
            });

            setSuccess(
                "Register successfully. Redirecting to login..."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error: unknown) {

            if (axios.isAxiosError(error)) {

                setError(
                    error.response?.data?.message ||
                    "Register failed"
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
                        Start your English learning journey
                        and grow your knowledge every day.
                    </p>

                    <div className="auth-features">

                        <div className="auth-feature">
                            <i className="bi bi-book"></i>

                            <span>
                                Learn at your own pace
                            </span>
                        </div>

                        <div className="auth-feature">
                            <i className="bi bi-stars"></i>

                            <span>
                                Build your learning journey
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
                            Create your account
                        </h2>

                        <p>
                            Join us and start learning today
                        </p>

                    </div>


                    <form onSubmit={handleRegister}>

                        <div className="auth-form-group">

                            <label>
                                Full Name
                            </label>

                            <div className="auth-input-wrapper">

                                <i className="bi bi-person"></i>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) =>
                                        setFullName(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                        </div>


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
                                    placeholder="At least 6 characters"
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

                        </div>


                        <div className="auth-form-group">

                            <label>
                                Confirm Password
                            </label>

                            <div className="auth-input-wrapper">

                                <i className="bi bi-shield-lock"></i>

                                <input
                                    type="password"
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(
                                            e.target.value
                                        )
                                    }
                                    minLength={6}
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
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm"></span>

                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create Account

                                    <i className="bi bi-arrow-right"></i>
                                </>
                            )}

                        </button>

                    </form>


                    <div className="auth-divider">

                        <span>
                            Already have an account?
                        </span>

                    </div>


                    <Link
                        to="/login"
                        className="auth-switch-btn"
                    >
                        Sign in instead
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default RegisterPage;