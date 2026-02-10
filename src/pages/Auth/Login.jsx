import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../utils/auth";
import "./Auth.scss";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const result = loginUser(email, password);
        if (!result.success) {
            setError(result.message);
        } else {
            navigate("/dashboard");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2 className="welcome-text">
                    {"Welcome Back".split("").map((char, index) => (
                        <span key={index} style={{ "--i": index }}>
                            {char === " " ? "\u00A0" : char}
                        </span>
                    ))}
                </h2>

                {error && <p className="error">{error}</p>}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

                <p>
                    New user? <Link to="/register">Register here</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;
