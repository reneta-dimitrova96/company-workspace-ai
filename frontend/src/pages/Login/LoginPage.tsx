import {useEffect, useState} from "react";
import type {SyntheticEvent} from "react";
import axios from "axios";
import {Alert} from "@mui/material";
import {useLocation, useNavigate} from "react-router-dom";

import {login} from "../../services/authService.ts";
import {saveTokens} from "../../services/tokenService.ts";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const [successMessage] = useState<string>(() => {
      const state = location.state as {
        successMessage?: string;
      } | null;

      return state?.successMessage ?? "";
    });

    useEffect(() => {
      if (location.state) {
        navigate(location.pathname, {
          replace: true,
          state: null,
        });
      }
    }, [location.pathname, location.state, navigate]);

    const handleSubmit = async (
        event: SyntheticEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await login({
                username,
                password,
            });

            saveTokens(data);
            navigate("/dashboard");
        } catch (error) {
            if (
                axios.isAxiosError(error) &&
                error.response?.status === 401
            ) {
                setError("Invalid username or password.");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Login</h1>

            {successMessage && (
                <Alert
                    severity="success"
                    sx={{mb: 2}}
                >
                    {successMessage}
                </Alert>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        name="username"
                        autoComplete="username"
                        type="text"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        autoComplete="current-password"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};

export default LoginPage;