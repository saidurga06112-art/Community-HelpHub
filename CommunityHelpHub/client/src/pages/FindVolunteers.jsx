
import { useEffect, useState } from "react";
import "./FindVolunteers.css";

function FindVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVolunteers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("/api/requests/volunteers", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load volunteers");
        }

        setVolunteers(data.volunteers || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVolunteers();
  }, []);

  const filteredVolunteers = volunteers.filter((volunteer) =>
    volunteer.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="volunteers-page">
      <div className="volunteers-heading">
        <h2>Find Volunteers 🤝</h2>
        <p>Connect with people who are ready to support your community.</p>
      </div>

      <input
        className="volunteer-search"
        type="text"
        placeholder="Search volunteers by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading volunteers...</p>}

      {error && <p className="volunteer-error">{error}</p>}

      {!loading && !error && filteredVolunteers.length === 0 && (
        <div className="no-volunteers">
          <span>🤝</span>
          <h3>No volunteers found</h3>
          <p>Try another name or check again later.</p>
        </div>
      )}

      {!loading && !error && (
        <div className="volunteer-grid">
          {filteredVolunteers.map((volunteer) => (
            <div className="volunteer-card" key={volunteer._id}>
              <div className="volunteer-avatar">
                {volunteer.name.charAt(0).toUpperCase()}
              </div>

              <h3>{volunteer.name}</h3>
              <span className="volunteer-role">Community Volunteer</span>

              <p>✉️ {volunteer.email}</p>
              <p>📞 {volunteer.phone}</p>

              <span className="volunteer-badge">
                Available Volunteer
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FindVolunteers;
