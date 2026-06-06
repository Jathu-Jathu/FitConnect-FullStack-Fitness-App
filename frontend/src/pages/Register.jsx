import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
    setError("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/users/register", form);
      setMessage("Account created successfully. Please login.");
      setTimeout(() => navigate("/login"), 900);
    } catch (err) {
      setError("Registration failed. Email may already exist.");
    }
  };

  return (
    <main className="premium-auth-page">
      <section className="auth-visual">
        <div className="auth-visual-content">
          <p>Start your journey.</p>
          <h1>FITCONNECT</h1>
          <span>
            Create your profile, share workouts, and follow fitness friends.
          </span>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card premium-auth-card">
          <p className="auth-kicker">Join FitConnect</p>
          <h1>Create account</h1>
          <p className="auth-subtitle">
            Build your fitness identity and connect with others.
          </p>

          {message && <span className="message">{message}</span>}
          {error && <span className="error">{error}</span>}

          <form onSubmit={handleRegister}>
            <input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />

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

            <button type="submit">Create Account</button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;