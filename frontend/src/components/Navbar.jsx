import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  const loadUnreadCount = async () => {
    if (!user?.id) return;

    try {
      const res = await API.get(`/notifications/user/${user.id}/unread-count`);
      setUnreadCount(res.data);
    } catch (error) {
      console.log("Unread count loading failed");
    }
  };

  useEffect(() => {
    loadUnreadCount();

    const interval = setInterval(loadUnreadCount, 5000);

    return () => clearInterval(interval);
  }, [user?.id]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="brand">
        <span>Fit</span>Connect
      </Link>

      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/feed">Feed</Link>
        <Link to="/goals">Goals</Link>
        <Link to="/users">Community</Link>
        <Link to="/profile">Profile</Link>

        <Link to="/notifications" className="notification-link">
          Notifications
          {unreadCount > 0 && (
            <span className="notification-badge">{unreadCount}</span>
          )}
        </Link>
      </div>

      <div className="nav-user">
        <span>{user?.username}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;