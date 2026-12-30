import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        "https://medical-camp-backend-dki6.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed!");
        return;
      }

      localStorage.setItem("adminToken", data.token);
      navigate("/admin");
    } catch (error) {
      console.error(error);
      setError("Unable to connect to server!");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>

      <div className="admin-login-card">
        <div className="login-logo">
          <span>+</span>
        </div>

        <h1>MediCamp</h1>
        <p className="login-subtitle">Admin Portal</p>

        <div className="login-divider"></div>

        <h2>Welcome Back!</h2>
        <p className="login-description">
          Login to manage medical camp registrations.
        </p>

        <form onSubmit={handleLogin} autoComplete="off">
          <div className="login-input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              autoComplete="off"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="login-input-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-submit-btn">
            Login to Dashboard
          </button>
        </form>

        <Link to="/" className="login-back-link">
          ← Back to Website
        </Link>

        <p className="login-footer">© 2026 MediCamp. All rights reserved.</p>
      </div>
    </div>
  );
}

export default AdminLogin;
