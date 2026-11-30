
import { useEffect, useState } from "react";
import { User, Mail, Phone, Lock, Save } from "lucide-react";
import "./Profile.css";

function Profile({ user, onProfileUpdated }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    currentPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("/api/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setForm((previous) => ({
          ...previous,
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
        }));

        onProfileUpdated?.(data.user);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      onProfileUpdated?.(data.user);

      setForm((previous) => ({
        ...previous,
        currentPassword: "",
        newPassword: "",
      }));

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="profile-loading">Loading profile...</p>;
  }

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h2>My Profile 👤</h2>
        <p>View and manage your account information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-avatar">
            {form.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{form.name}</h3>
            <span>{user?.role || "user"}</span>
          </div>
        </div>

        {message && (
          <div className="profile-success">{message}</div>
        )}

        {error && (
          <div className="profile-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Full Name</label>
              <div className="profile-input-wrap">
                <User />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <div className="profile-input-wrap disabled">
                <Mail />
                <input
                  type="email"
                  value={form.email}
                  disabled
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              <div className="profile-input-wrap">
                <Phone />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Account Role</label>
              <div className="profile-input-wrap disabled">
                <User />
                <input
                  type="text"
                  value={user?.role || "user"}
                  disabled
                />
              </div>
            </div>
          </div>

          <div className="profile-password-section">
            <h3><Lock /> Change Password</h3>
            <p>Leave these fields empty if you don't want to change your password.</p>

            <div className="profile-form-grid">
              <div className="profile-field">
                <label>Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="Enter current password"
                  value={form.currentPassword}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
              </div>

              <div className="profile-field">
                <label>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Enter new password"
                  value={form.newPassword}
                  onChange={handleChange}
                  minLength={6}
                  autoComplete="new-password"
                />
              </div>
            </div>
          </div>

          <button
            className="profile-save-btn"
            type="submit"
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
