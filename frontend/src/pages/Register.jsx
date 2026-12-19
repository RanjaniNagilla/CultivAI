import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sprout } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "", email: "", password: "", phone: "", location: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="brand auth-brand"><Sprout /> CultivAI</Link>
        <span className="eyebrow">JOIN CULTIVAI</span>
        <h1>Create your account</h1>
        <p>Get started with smarter agricultural decisions.</p>

        <form onSubmit={submit}>
          {[
            ["name", "Full name", "Your name", "text"],
            ["email", "Email address", "you@example.com", "email"],
            ["phone", "Phone number", "Your phone number", "tel"],
            ["location", "Farm location", "City or village", "text"],
            ["password", "Password", "At least 8 characters", "password"]
          ].map(([name, label, placeholder, type]) => (
            <div key={name}>
              <label>{label}</label>
              <input
                name={name}
                type={type}
                placeholder={placeholder}
                required={name === "name" || name === "email" || name === "password"}
                minLength={name === "password" ? 8 : undefined}
                value={form[name]}
                onChange={update}
              />
            </div>
          ))}

          {error && <p className="error-message">{error}</p>}

          <button className="primary-button full-button" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}