import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const result = await loginUser(formData.username, formData.password);
      localStorage.setItem("campusUser", JSON.stringify(result.user));

      if (result.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/clubs");
      }
    } catch (apiError) {
      setError(apiError.message);
    }
  };

  return (
    <div className="container">
      <div className="auth-wrap">
        <h1 className="app-title">Campus Connect</h1>
        <p className="subtitle">Sign in to access clubs and events</p>
        <form className="card" onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {error && <p className="error-text">{error}</p>}

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
