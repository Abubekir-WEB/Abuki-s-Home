import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handlesubmit(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:4000/user/login",
                {
                    email,
                    password
                }
            );

            console.log(response.data);

            // Save JWT token
            localStorage.setItem("token", response.data);

            // Navigate after successful login
            navigate("/posts");

        } catch (error) {
            console.error("Login Error:", error);

            setError(
                error.response?.data || "Login failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-badge">Abuk's Home</div>
                <h1 className="login-title">
                    Log in to <span>your account</span>
                </h1>
                <p className="login-subtitle">See what's happening in the world right now.</p>

                <form className="login-form" onSubmit={handlesubmit}>

                    <label className="login-label" htmlFor="email">Enter Email</label>
                    <input
                        id="email"
                        className="login-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />

                    <label className="login-label" htmlFor="password">Enter Password</label>
                    <input
                        id="password"
                        className="login-input"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />

                    {error && <p className="login-error">{error}</p>}

                    <button className="login-button" type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="login-footer">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;