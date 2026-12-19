import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";

export default function Profile() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "", phone: "", location: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        location: user.location || ""
      });
    }
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      await authService.updateProfile(form);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-title">
        <span className="eyebrow">ACCOUNT SETTINGS</span>
        <h1>My Profile</h1>
        <p>Manage your CultivAI account information.</p>
      </div>

      <div className="form-card profile-card">
        <div className="profile-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "F"}
        </div>
        <h2>{user?.name}</h2>
        <p>{user?.email}</p>

        <form onSubmit={submit}>
          {[
            ["name", "Full name"],
            ["phone", "Phone number"],
            ["location", "Farm location"]
          ].map(([key, label]) => (
            <div className="form-field" key={key}>
              <label>{label}</label>
              <input
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}

          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-message">{error}</p>}

          <button className="primary-button" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}