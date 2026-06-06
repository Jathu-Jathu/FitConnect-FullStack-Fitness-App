import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/feed").then((res) => setPosts(res.data)).catch(() => {});
    API.get("/users").then((res) => setUsers(res.data)).catch(() => {});
  }, []);

  const myPosts = posts.filter((post) => post.userId === user?.id);
  const totalLikes = myPosts.reduce(
    (sum, post) => sum + (post.likedUserIds?.length || 0),
    0
  );

  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="app-shell">
        <section className="dashboard-hero">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Hi {user?.username}, ready to move today?</h1>
            <p>
              Track your fitness activity, share workout moments, and stay
              connected with your fitness community.
            </p>
          </div>

          <div className="dashboard-hero-card">
            <span>Your Progress</span>
            <h2>{myPosts.length}</h2>
            <p>workouts shared</p>
          </div>
        </section>

        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <span>Total Workouts</span>
            <h2>{myPosts.length}</h2>
          </div>

          <div className="dashboard-stat-card">
            <span>Total Likes</span>
            <h2>{totalLikes}</h2>
          </div>

          <div className="dashboard-stat-card">
            <span>Followers</span>
            <h2>{user?.followersCount || 0}</h2>
          </div>

          <div className="dashboard-stat-card">
            <span>Community Users</span>
            <h2>{users.length}</h2>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-panel">
            <div className="section-title">
              <h2>Recent Community Workouts</h2>
              <p>Latest activity from your fitness network</p>
            </div>

            {recentPosts.length === 0 ? (
              <div className="empty-state">
                <h3>No workouts yet</h3>
                <p>Start by sharing your first fitness moment.</p>
              </div>
            ) : (
              <div className="recent-list">
                {recentPosts.map((post) => (
                  <div className="recent-item" key={post.id}>
                    <div>
                      <h3>{post.workoutTitle}</h3>
                      <p>
                        {post.username} • {post.workoutType}
                      </p>
                    </div>

                    <span>{post.durationMinutes || 0} min</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dashboard-panel side-panel">
            <div className="section-title">
              <h2>My Profile</h2>
              <p>Your current fitness summary</p>
            </div>

            <div className="profile-dashboard-info">
              <div>
                <span>Fitness Level</span>
                <strong>{user?.fitnessLevel || "Not set"}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{user?.location || "Not set"}</strong>
              </div>

              <div>
                <span>Following</span>
                <strong>{user?.followingCount || 0}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Dashboard;