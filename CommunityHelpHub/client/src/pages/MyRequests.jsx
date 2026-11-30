
import { useEffect, useState } from "react";
import "./MyRequests.css";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("/api/requests/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load requests");
      }

      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const completeRequest = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`/api/requests/${id}/complete`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to complete request");
      }

      alert("Request completed successfully!");
      fetchRequests();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading your requests...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="my-requests-page">
      <h2>My Help Requests 📋</h2>
      <p>Track the progress of your community help requests.</p>

      {requests.length === 0 ? (
        <div className="no-requests">
          <h3>No requests yet</h3>
          <p>Your submitted help requests will appear here.</p>
        </div>
      ) : (
        <div className="requests-grid">
          {requests.map((request) => (
            <div className="request-card" key={request._id}>
              <h3>{request.title}</h3>

              <p><strong>Category:</strong> {request.category}</p>
              <p><strong>Description:</strong> {request.description}</p>
              <p><strong>Location:</strong> {request.location}</p>
              <p><strong>Urgency:</strong> {request.urgency}</p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={`status ${request.status?.toLowerCase()}`}>
                  {request.status}
                </span>
              </p>

              {request.acceptedBy && (
                <p>
                  <strong>Accepted by:</strong>{" "}
                  {request.acceptedBy.name}
                </p>
              )}

              {request.status === "Accepted" && (
                <button
                  onClick={() => completeRequest(request._id)}
                >
                  Mark as Completed
                </button>
              )}

              {request.status === "Completed" && (
                <span className="completed-label">
                  ✓ Completed
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRequests;
