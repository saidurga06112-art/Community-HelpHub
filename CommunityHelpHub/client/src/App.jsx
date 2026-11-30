
import { useState } from "react";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import "./index.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  const handleAuthSuccess = (loggedInUser) => {
    localStorage.setItem("user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleProfileUpdated = (updatedUser) => {
    const updatedData = {
      ...user,
      ...updatedUser,
    };

    localStorage.setItem("user", JSON.stringify(updatedData));
    setUser(updatedData);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
      onProfileUpdated={handleProfileUpdated}
    />
  );
}

export default App;
