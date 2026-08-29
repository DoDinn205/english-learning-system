import { useState, type SyntheticEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { login } from "../../api/auth.api";

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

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
            if (user.role === "ADMIN") {
                navigate("/admin");
            }
            if (user.role === "LECTURER") {
                navigate("/lecturer");
            }
            if (user.role === "STUDENT") {
                navigate("/student");
            }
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
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />
                </div>
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />
                </div>
                {error && (
                    <p>{error}</p>
                )}
                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Logging in..."
                        : "Login"}
                </button>
            </form>
        </div>
    );
}

export default LoginPage;