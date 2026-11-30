
import { useEffect, useState } from "react";
import {
  Users,
  Handshake,
  ClipboardList,
  Clock,
  CheckCircle,
  RefreshCw
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const apiRequest = async (url, options = {}) => {
    const token = localStorage.getItem("token");

    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  };

  const loadAdminData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsData, usersData, requestsData] = await Promise.all([
        apiRequest("/api/admin/stats"),
        apiRequest("/api/admin/users"),
        apiRequest("/api/admin/requests")
      ]);

      setStats(statsData.stats);
      setUsers(usersData.users);
      setRequests(requestsData.requests);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const updateRole = async (id, role) => {
    try {
      const data = await apiRequest(`/api/admin/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role })
      });

      setMessage(data.message);
      await loadAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleStatus = async (user) => {
    try {
      const data = await apiRequest(`/api/admin/users/${user._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !user.isActive })
      });

      setMessage(data.message);
      await loadAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateRequest = async (id, status) => {
    try {
      const data = await apiRequest(`/api/admin/requests/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });

      setMessage(data.message);
      await loadAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p>Loading Admin Dashboard...</p>;
  }

  return (
    <div className="admin-page">
      <div className="admin-intro">
        <div>
          <p>CONTROL CENTER</p>
          <h2>Admin Dashboard</h2>
          <span>Manage community users and requests.</span>
        </div>

        <button onClick={loadAdminData}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <p className="admin-error">{error}</p>}
      {message && <p className="admin-success">{message}</p>}

      {stats && (
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <Users />
            <span>Total Users</span>
            <h3>{stats.totalUsers}</h3>
          </div>

          <div className="admin-stat-card">
            <Handshake />
            <span>Volunteers</span>
            <h3>{stats.totalVolunteers}</h3>
          </div>

          <div className="admin-stat-card">
            <Users />
            <span>Active Accounts</span>
            <h3>{stats.activeUsers}</h3>
          </div>

          <div className="admin-stat-card">
            <ClipboardList />
            <span>Total Requests</span>
            <h3>{stats.totalRequests}</h3>
          </div>

          <div className="admin-stat-card">
            <Clock />
            <span>Pending Requests</span>
            <h3>{stats.pendingRequests}</h3>
          </div>

          <div className="admin-stat-card">
            <CheckCircle />
            <span>Completed Requests</span>
            <h3>{stats.completedRequests}</h3>
          </div>
        </div>
      )}

      <div className="admin-tabs">
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Manage Users ({users.length})
        </button>

        <button
          className={activeTab === "requests" ? "active" : ""}
          onClick={() => setActiveTab("requests")}
        >
          Manage Requests ({requests.length})
        </button>
      </div>

      {activeTab === "users" && (
        <div className="admin-table-card">
          <h3>Registered Users</h3>

          <div className="admin-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Change Role</th>
                  <th>Account Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item._id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.role}</td>
                    <td>{item.isActive ? "Active" : "Inactive"}</td>

                    <td>
                      {item.role !== "admin" ? (
                        <select
                          value={item.role}
                          onChange={(e) => updateRole(item._id, e.target.value)}
                        >
                          <option value="user">User</option>
                          <option value="volunteer">Volunteer</option>
                        </select>
                      ) : (
                        "Protected"
                      )}
                    </td>

                    <td>
                      {item.role !== "admin" && (
                        <button
                          onClick={() => toggleStatus(item)}
                        >
                          {item.isActive ? "Deactivate" : "Activate"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="6">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "requests" && (
        <div className="admin-table-card">
          <h3>All Help Requests</h3>

          <div className="admin-table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Requested By</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((item) => (
                  <tr key={item._id}>
                    <td>{item.title}</td>
                    <td>{item.category}</td>
                    <td>{item.requestedBy?.name || "Unknown"}</td>
                    <td>{item.location}</td>
                    <td>{item.status}</td>
                    <td>
                      <button
                        onClick={() =>
                          updateRequest(
                            item._id,
                            item.status === "Completed" ? "Pending" : "Completed"
                          )
                        }
                      >
                        {item.status === "Completed" ? "Reset" : "Complete"}
                      </button>
                    </td>
                  </tr>
                ))}

                {requests.length === 0 && (
                  <tr>
                    <td colSpan="6">No requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
