import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = () => {
    API.get(`/notifications/user/${user.id}`).then((res) =>
      setNotifications(res.data)
    );
  };

  useEffect(() => {
    if (user) loadNotifications();
  }, [user]);

  const markRead = async (id) => {
    await API.put(`/notifications/${id}/read`);
    loadNotifications();
  };

  return (
    <>
      <Navbar />
      <main className="app-shell">
        <div className="page">
          <h1>Notifications</h1>

          <div className="feed-list">
            {notifications.length === 0 ? (
              <p>No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <div className="feed-card" key={n.id}>
                  <div className="feed-header">
                    <strong>{n.type}</strong>
                    <span>{n.read ? "Read" : "Unread"}</span>
                  </div>

                  <p>{n.message}</p>

                  {!n.read && (
                    <button className="small-btn" onClick={() => markRead(n.id)}>
                      Mark as Read
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default Notifications;