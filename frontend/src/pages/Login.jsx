import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users/login", form);
      login(res.data);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <main className="premium-auth-page">
      <section className="auth-visual">
        <div className="auth-visual-content">
          <p>Train. Share. Grow.</p>
           <h1>FITCONNECT</h1>
          <span>
            Connect with your fitness community and keep your progress alive.
          </span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card premium-auth-card">
          <p className="auth-kicker">Welcome back</p>
          <h1>Sign in</h1>
          <p className="auth-subtitle">
            Continue your fitness journey with your community.
          </p>

          {error && <span className="error">{error}</span>}

          <form onSubmit={handleLogin}>
            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">Sign In</button>
          </form>

          <p className="auth-switch">
            Don&apos;t have an account? <Link to="/register">Create account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;