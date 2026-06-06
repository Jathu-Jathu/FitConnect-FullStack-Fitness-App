import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const defaultAvatar =
  "https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg";

function Users() {
  const { user, login, token } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const loadUsers = () => {
    API.get("/users").then((res) => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const followUser = async (targetUserId) => {
    const res = await API.put(`/users/${user.id}/follow/${targetUserId}`);
    login({ token, user: res.data });
    loadUsers();
  };

  const unfollowUser = async (targetUserId) => {
    const res = await API.put(`/users/${user.id}/unfollow/${targetUserId}`);
    login({ token, user: res.data });
    loadUsers();
  };

  const filteredUsers = users
    .filter((u) => u.id !== user.id)
    .filter((u) =>
      u.username?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <>
      <Navbar />

      <main className="app-shell">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Community</p>
            <h1>Find Fitness Friends</h1>
            <p>
              Follow users, view their profile summary, and grow your fitness
              network.
            </p>
          </div>
        </section>

        <div className="page">
          <input
            className="search-box"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="users-grid">
            {filteredUsers.map((u) => {
              const isFollowing = user.following?.includes(u.id);

              return (
                <div className="user-card premium-user-card" key={u.id}>
                  <img
                    src={u.profileImage || defaultAvatar}
                    alt={u.username}
                  />

                  <h2>{u.username}</h2>
                  <p>{u.bio || "Fitness community member"}</p>

                  <div className="profile-tags">
                    <span>{u.fitnessLevel || "Fitness Level N/A"}</span>
                    <span>{u.location || "Location N/A"}</span>
                  </div>

                  <div className="user-stats">
                    <span>{u.followersCount || 0} Followers</span>
                    <span>{u.followingCount || 0} Following</span>
                  </div>

                  {isFollowing ? (
                    <button
                      className="unfollow-btn"
                      onClick={() => unfollowUser(u.id)}
                    >
                      Unfollow
                    </button>
                  ) : (
                    <button
                      className="small-btn"
                      onClick={() => followUser(u.id)}
                    >
                      Follow
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}

export default Users;