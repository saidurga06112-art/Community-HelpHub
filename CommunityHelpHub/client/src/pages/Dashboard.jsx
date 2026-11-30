
import { useState } from "react";
import "./Dashboard.css";

import RequestHelp from "./RequestHelp";
import MyRequests from "./MyRequests";
import FindVolunteers from "./FindVolunteers";
import AvailableRequests from "./AvailableRequests";
import DashboardStats from "../components/DashboardStats";
import Profile from "./Profile";
import AdminDashboard from "./AdminDashboard";

function Dashboard({ user, onLogout, onProfileUpdated }) {
  const [activePage, setActivePage] = useState("Dashboard");

  const commonItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Profile", icon: "👤" }
  ];

  const userItems = [
    { name: "Request Help", icon: "🙋" },
    { name: "Find Volunteers", icon: "🤝" },
    { name: "My Requests", icon: "📋" }
  ];

  const volunteerItems = [
    { name: "Available Requests", icon: "🆘" },
    { name: "My Requests", icon: "📋" }
  ];

  const adminItems = [
    { name: "Admin Panel", icon: "🛡️" }
  ];

  const menuItems = [
    ...commonItems,
    ...(user?.role === "admin"
      ? adminItems
      : user?.role === "volunteer"
        ? volunteerItems
        : userItems)
  ];

  return (
    <div className="hub-layout">

      {/* SIDEBAR */}
      <aside className="hub-sidebar">

        <div className="hub-brand">
          <span className="hub-brand-icon">🤝</span>
          <div>
            <h2>Community</h2>
            <p>HELP HUB</p>
          </div>
        </div>

        <p className="hub-menu-title">MENU</p>

        <nav className="hub-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activePage === item.name
                  ? "hub-nav-item active"
                  : "hub-nav-item"
              }
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="hub-sidebar-bottom">

          <div className="hub-user-mini">
            <div className="hub-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user?.name}</strong>
              <small>{user?.role}</small>
            </div>
          </div>

          <button className="hub-logout" onClick={onLogout}>
            ↪ Logout
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="hub-main">

        {/* HEADER */}
        <header className="hub-header">

          <div>
            <p className="hub-breadcrumb">
              Community Help Hub / {activePage}
            </p>

            <h1>{activePage}</h1>
          </div>

          <div className="hub-header-user">
            <span>🔔</span>

            <div className="hub-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>

        </header>

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <>
            <section className="hub-welcome">
              <div>
                <p>WELCOME BACK 👋</p>
                <h2>Hello, {user?.name}!</h2>
                <span>
                  Together, we can make our community stronger.
                </span>
              </div>

              <div className="hub-welcome-icon">
                🌱
              </div>
            </section>

            <DashboardStats />

            <section className="hub-content-card">
              <h2>Quick Actions</h2>
              <p>What would you like to do today?</p>

              <div className="hub-actions">

                {user?.role === "volunteer" ? (
                  <button
                    onClick={() => setActivePage("Available Requests")}
                  >
                    <span>🆘</span>
                    <strong>Available Requests</strong>
                    <small>Find people who need your help</small>
                  </button>
                ) : user?.role === "admin" ? (
                  <button
                    onClick={() => setActivePage("Admin Panel")}
                  >
                    <span>🛡️</span>
                    <strong>Admin Panel</strong>
                    <small>Manage users and help requests</small>
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => setActivePage("Request Help")}
                    >
                      <span>🙋</span>
                      <strong>Request Help</strong>
                      <small>Tell the community what you need</small>
                    </button>

                    <button
                      onClick={() => setActivePage("Find Volunteers")}
                    >
                      <span>🤝</span>
                      <strong>Find Volunteers</strong>
                      <small>Connect with people who can help</small>
                    </button>
                  </>
                )}

                <button
                  onClick={() => setActivePage("My Requests")}
                >
                  <span>📋</span>
                  <strong>My Requests</strong>
                  <small>View and track your requests</small>
                </button>

              </div>
            </section>
          </>
        )}

        {activePage === "Request Help" && <RequestHelp />}

        {activePage === "My Requests" && <MyRequests />}

        {activePage === "Find Volunteers" && <FindVolunteers />}

        {activePage === "Available Requests" && <AvailableRequests />}

        {activePage === "Profile" && (
          <Profile
            user={user}
            onProfileUpdated={onProfileUpdated}
          />
        )}

        {/* ADMIN PANEL */}
        {activePage === "Admin Panel" && user?.role === "admin" && (
          <AdminDashboard />
        )}

      </main>
    </div>
  );
}

export default Dashboard;
