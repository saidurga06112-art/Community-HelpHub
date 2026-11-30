
import { useEffect, useState } from "react";
import axios from "axios";
import {
  MapPin,
  Clock,
  User,
  HeartHandshake,
  RefreshCw
} from "lucide-react";
import "./AvailableRequests.css";

export default function AvailableRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [acceptingId, setAcceptingId] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get("/api/requests", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setRequests(response.data.requests || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load help requests"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleAccept = async (requestId) => {
    try {
      setAcceptingId(requestId);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `/api/requests/${requestId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data.message);

      setRequests((previousRequests) =>
        previousRequests.filter((request) => request._id !== requestId)
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to accept request"
      );
    } finally {
      setAcceptingId(null);
    }
  };

  return (
    <div className="available-page">
      <div className="available-header">
        <div>
          <h1>Available Help Requests</h1>
          <p>Find people who need your support and make a difference.</p>
        </div>

        <button
          className="refresh-btn"
          onClick={fetchRequests}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {message && <div className="available-success">{message}</div>}
      {error && <div className="available-error">{error}</div>}

      {loading ? (
        <div className="available-empty">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="available-empty">
          <HeartHandshake size={45} />
          <h3>No available requests</h3>
          <p>There are no pending help requests right now.</p>
        </div>
      ) : (
        <div className="available-grid">
          {requests.map((request) => (
            <div className="available-card" key={request._id}>
              <div className="available-card-top">
                <span className="request-category">
                  {request.category}
                </span>

                <span
                  className={`urgency-tag ${request.urgency?.toLowerCase()}`}
                >
                  {request.urgency} Urgency
                </span>
              </div>

              <h3>{request.title}</h3>

              <p className="request-description">
                {request.description}
              </p>

              <div className="request-info">
                <span>
                  <MapPin size={16} />
                  {request.location}
                </span>

                <span>
                  <User size={16} />
                  {request.requestedBy?.name || "Community Member"}
                </span>

                <span>
                  <Clock size={16} />
                  {new Date(request.createdAt).toLocaleDateString()}
                </span>
              </div>

              <button
                className="accept-request-btn"
                onClick={() => handleAccept(request._id)}
                disabled={acceptingId === request._id}
              >
                <HeartHandshake size={18} />
                {acceptingId === request._id
                  ? "Accepting..."
                  : "Accept Request"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
