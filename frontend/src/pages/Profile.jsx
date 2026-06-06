import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const defaultAvatar =
  "https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg";

function Profile() {
  const { user, login, token } = useAuth();

  const [form, setForm] = useState({
    bio: user?.bio || "",
    profileImage: user?.profileImage || "",
    age: user?.age || "",
    height: user?.height || "",
    weight: user?.weight || "",
    fitnessLevel: user?.fitnessLevel || "",
    location: user?.location || "",
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const compressImage = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const img = new Image();

        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = 500;

          canvas.width = size;
          canvas.height = size;

          const ctx = canvas.getContext("2d");

          const minSide = Math.min(img.width, img.height);
          const startX = (img.width - minSide) / 2;
          const startY = (img.height - minSide) / 2;

          ctx.drawImage(
            img,
            startX,
            startY,
            minSide,
            minSide,
            0,
            0,
            size,
            size
          );

          const compressedBase64 = canvas.toDataURL("image/jpeg", 0.75);
          resolve(compressedBase64);
        };

        img.onerror = reject;
        img.src = reader.result;
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const compressedImage = await compressImage(file);

    setForm((prev) => ({
      ...prev,
      profileImage: compressedImage,
    }));
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const res = await API.put(`/users/${user.id}/profile`, {
        ...form,
        age: Number(form.age || 0),
        height: Number(form.height || 0),
        weight: Number(form.weight || 0),
      });

      login({ token, user: res.data });
      alert("Profile updated successfully");
    } catch (error) {
      console.log(error);
      alert("Profile update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="app-shell">
        <section className="profile-hero">
          <div className="profile-avatar-wrap">
            <img
              className="profile-avatar"
              src={form.profileImage || defaultAvatar}
              alt="profile"
            />

            <label className="upload-btn">
              Choose Photo
              <input type="file" accept="image/*" onChange={handleImageSelect} />
            </label>
          </div>

          <div>
            <p className="eyebrow">My Fitness Identity</p>
            <h1>{user?.username}</h1>
            <p>{form.bio || "Add a short bio to introduce yourself."}</p>

            <div className="profile-mini-stats">
              <span>{user?.followersCount || 0} Followers</span>
              <span>{user?.followingCount || 0} Following</span>
              <span>{form.fitnessLevel || "Fitness level not set"}</span>
            </div>
          </div>
        </section>

        <section className="profile-layout">
          <div className="profile-summary-card">
            <h2>Profile Summary</h2>

            <div className="summary-item">
              <span>Age</span>
              <strong>{form.age || 0}</strong>
            </div>

            <div className="summary-item">
              <span>Height</span>
              <strong>{form.height || 0} cm</strong>
            </div>

            <div className="summary-item">
              <span>Weight</span>
              <strong>{form.weight || 0} kg</strong>
            </div>

            <div className="summary-item">
              <span>Location</span>
              <strong>{form.location || "Not set"}</strong>
            </div>
          </div>

          <form className="premium-form" onSubmit={updateProfile}>
            <h2>Edit Profile</h2>

            <label>Bio</label>
            <textarea
              name="bio"
              placeholder="Tell something about your fitness journey"
              value={form.bio}
              onChange={handleChange}
            />

            <div className="form-row">
              <div>
                <label>Age</label>
                <input
                  name="age"
                  type="number"
                  value={form.age}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Height</label>
                <input
                  name="height"
                  type="number"
                  value={form.height}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div>
                <label>Weight</label>
                <input
                  name="weight"
                  type="number"
                  value={form.weight}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Fitness Level</label>
                <input
                  name="fitnessLevel"
                  placeholder="Beginner / Intermediate / Advanced"
                  value={form.fitnessLevel}
                  onChange={handleChange}
                />
              </div>
            </div>

            <label>Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
            />

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </section>
      </main>
    </>
  );
}

export default Profile;