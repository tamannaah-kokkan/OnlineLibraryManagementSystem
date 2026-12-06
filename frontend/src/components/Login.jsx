import "./Login.css";
import React, { useState } from "react";

function Login({ onLogin }) {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

    function handleLogin() {
        if (username === "admin" && password === "admin123") {
            onLogin();
        } else {
            setError("Invalid username or password");
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>Library Management</h1>
                <p>Administrator Login</p>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>
                    Login
                </button>

                <p className="login-error">{error}</p>
            </div>
        </div>
    );
}

export default Login;
