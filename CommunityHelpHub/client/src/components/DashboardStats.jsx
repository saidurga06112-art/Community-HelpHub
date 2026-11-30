
import { useEffect, useState } from "react";
import {
  Users,
  HandHeart,
  ClipboardList,
  CheckCircle,
  Clock,
  Activity
} from "lucide-react";

import "./DashboardStats.css";

function DashboardStats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVolunteers: 0,
    totalRequests: 0,
    completedRequests: 0,
    pendingRequests: 0,
    acceptedRequests: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("/api/requests/stats", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load statistics");
        }

        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: <Users />,
      color: "blue"
    },
    {
      title: "Volunteers",
      value: stats.totalVolunteers,
      icon: <HandHeart />,
      color: "green"
    },
    {
      title: "Total Requests",
      value: stats.totalRequests,
      icon: <ClipboardList />,
      color: "purple"
    },
    {
      title: "Completed",
      value: stats.completedRequests,
      icon: <CheckCircle />,
      color: "orange"
    },
    {
      title: "Pending",
      value: stats.pendingRequests,
      icon: <Clock />,
      color: "pink"
    },
    {
      title: "Accepted",
      value: stats.acceptedRequests,
      icon: <Activity />,
      color: "cyan"
    }
  ];

  if (loading) {
    return <p className="stats-message">Loading dashboard statistics...</p>;
  }

  if (error) {
    return <p className="stats-error">{error}</p>;
  }

  return (
    <div className="dashboard-stats">
      <div className="stats-heading">
        <h2>Community Overview</h2>
        <p>Live statistics from your community.</p>
      </div>

      <div className="stats-grid">
        {statCards.map((card) => (
          <div className="stat-card" key={card.title}>
            <div className={`stat-icon ${card.color}`}>
              {card.icon}
            </div>

            <div>
              <p>{card.title}</p>
              <h3>{card.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardStats;
