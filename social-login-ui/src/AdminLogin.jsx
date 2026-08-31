import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    const token = btoa(`${username}:${password}`);

    

try {
  const response = await fetch(
    `${API_URL}/api/admin/users`,
    {
      headers: {
        Authorization: `Basic ${token}`,
      },
    }
  );

      if (response.ok) {
        sessionStorage.setItem("adminAuth", token);
        navigate("/admin/dashboard");
      } else {
        setError("Invalid admin ID or password");
      }
    } catch (error) {
      console.error(error);
      setError("Server unavailable");
    }
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">

        <div className="admin-icon">
          🔐
        </div>

        <h1>Admin Login</h1>

        <p className="admin-subtitle">
          Enter your administrator credentials
        </p>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Admin ID"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            autoComplete="username"
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            autoComplete="current-password"
          />

          <button type="submit">
            Login
          </button>

        </form>

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}

      </div>
    </main>
  );
}

export default AdminLogin;