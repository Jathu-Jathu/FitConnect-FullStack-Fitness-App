import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Feed() {
  const { user } = useAuth();

  const [posts, setPosts] = useState([]);
  const [images, setImages] = useState([]);
  const [video, setVideo] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);

  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [commentText, setCommentText] = useState({});

  const [form, setForm] = useState({
    workoutTitle: "",
    workoutType: "",
    description: "",
    durationMinutes: "",
    caloriesBurned: "",
  });

  const loadFeed = () => {
    API.get("/feed")
      .then((res) => setPosts(res.data))
      .catch(() => console.log("Feed loading failed"));
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const readFileAsBase64 = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  };

  const handleImages = async (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 4) {
      alert("Maximum 4 images only");
      return;
    }

    const base64Images = await Promise.all(files.map(readFileAsBase64));
    setImages(base64Images);
  };

  const handleVideo = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const videoElement = document.createElement("video");
    videoElement.preload = "metadata";

    videoElement.onloadedmetadata = async () => {
      window.URL.revokeObjectURL(videoElement.src);

      if (videoElement.duration > 50) {
        alert("Video must be 50 seconds or less");
        e.target.value = "";
        setVideo("");
        return;
      }

      const base64Video = await readFileAsBase64(file);
      setVideo(base64Video);
    };

    videoElement.src = URL.createObjectURL(file);
  };

  const resetForm = () => {
    setForm({
      workoutTitle: "",
      workoutType: "",
      description: "",
      durationMinutes: "",
      caloriesBurned: "",
    });

    setImages([]);
    setVideo("");
    setEditingPostId(null);
  };

  const createPost = async (e) => {
    e.preventDefault();

    const postData = {
      ...form,
      userId: user.id,
      username: user.username,
      durationMinutes: Number(form.durationMinutes),
      caloriesBurned: Number(form.caloriesBurned),
      imageUrls: images,
      videoUrl: video,
    };

    if (editingPostId) {
      await API.put(`/posts/${editingPostId}`, postData);
    } else {
      await API.post("/posts", postData);
    }

    resetForm();
    loadFeed();
  };

  const editPost = (post) => {
    setEditingPostId(post.id);

    setForm({
      workoutTitle: post.workoutTitle,
      workoutType: post.workoutType,
      description: post.description,
      durationMinutes: post.durationMinutes,
      caloriesBurned: post.caloriesBurned,
    });

    setImages(post.imageUrls || []);
    setVideo(post.videoUrl || "");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDeleteModal = (postId) => {
    setSelectedPostId(postId);
    setDeleteModal(true);
  };

  const confirmDeletePost = async () => {
    await API.delete(`/posts/${selectedPostId}/user/${user.id}`);

    setDeleteModal(false);
    setSelectedPostId(null);
    loadFeed();
  };

  const likePost = async (postId) => {
    await API.put(`/posts/${postId}/like/${user.id}`);
    loadFeed();
  };

  const commentPost = async (postId) => {
    const text = commentText[postId];

    if (!text || text.trim() === "") return;

    await API.post(`/posts/${postId}/comment`, {
      userId: user.id,
      username: user.username,
      text,
    });

    setCommentText({ ...commentText, [postId]: "" });
    loadFeed();
  };

  return (
    <>
      <Navbar />

      <main className="app-shell">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Activity Feed</p>
            <h1>
              {editingPostId
                ? "Edit Your Fitness Moment"
                : "Share Your Fitness Moment"}
            </h1>
            <p>
              Add workout updates with photos or a short video and connect with
              your fitness community.
            </p>
          </div>
        </section>

        <div className="page">
          <form className="post-form premium-post-form" onSubmit={createPost}>
            <input
              name="workoutTitle"
              placeholder="Workout title"
              value={form.workoutTitle}
              onChange={handleChange}
              required
            />

            <input
              name="workoutType"
              placeholder="Workout type"
              value={form.workoutType}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Describe your workout"
              value={form.description}
              onChange={handleChange}
              required
            />

            <div className="form-row">
              <input
                name="durationMinutes"
                type="number"
                placeholder="Duration minutes"
                value={form.durationMinutes}
                onChange={handleChange}
                required
              />

              <input
                name="caloriesBurned"
                type="number"
                placeholder="Calories burned"
                value={form.caloriesBurned}
                onChange={handleChange}
                required
              />
            </div>

            <div className="media-upload-row">
              <label className="media-upload-btn">
                Add Photos Max 4
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImages}
                />
              </label>

              <label className="media-upload-btn">
                Add Video Max 50s
                <input type="file" accept="video/*" onChange={handleVideo} />
              </label>
            </div>

            {images.length > 0 && (
              <div className="image-preview-grid">
                {images.map((img, index) => (
                  <img key={index} src={img} alt="preview" />
                ))}
              </div>
            )}

            {video && <video className="video-preview" src={video} controls />}

            <button type="submit">
              {editingPostId ? "Update Workout" : "Share Workout"}
            </button>

            {editingPostId && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </form>

          <div className="feed-list">
            {posts.length === 0 ? (
              <p>No workout posts yet.</p>
            ) : (
              posts.map((post) => (
                <div className="feed-card premium-feed-card" key={post.id}>
                  <div className="feed-header">
                    <strong>{post.username}</strong>
                    <span>{post.workoutType}</span>
                  </div>

                  <h2>{post.workoutTitle}</h2>
                  <p>{post.description}</p>

                  {post.imageUrls?.length > 0 && (
                    <div className={`post-images count-${post.imageUrls.length}`}>
                      {post.imageUrls.map((img, index) => (
                        <img key={index} src={img} alt="post" />
                      ))}
                    </div>
                  )}

                  {post.videoUrl && (
                    <video className="post-video" src={post.videoUrl} controls />
                  )}

                  <div className="feed-meta">
                    <span>⏱ {post.durationMinutes} min</span>
                    <span>🔥 {post.caloriesBurned} cal</span>
                    <span>❤️ {post.likedUserIds?.length || 0}</span>
                    <span>💬 {post.comments?.length || 0}</span>
                  </div>

                  <div className="action-row">
                    <button onClick={() => likePost(post.id)}>Like</button>

                    {post.userId === user.id && (
                      <>
                        <button onClick={() => editPost(post)}>Edit</button>
                        <button onClick={() => openDeleteModal(post.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </div>

                  <div className="comment-input-box">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={commentText[post.id] || ""}
                      onChange={(e) =>
                        setCommentText({
                          ...commentText,
                          [post.id]: e.target.value,
                        })
                      }
                    />

                    <button onClick={() => commentPost(post.id)}>Post</button>
                  </div>

                  {post.comments?.length > 0 && (
                    <div className="comments-box">
                      {post.comments.map((c, index) => (
                        <p key={index}>
                          <strong>{c.username}:</strong> {c.text}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {deleteModal && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <h2>Delete Post?</h2>
            <p>Are you sure you want to delete this workout post?</p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="cancel-delete-btn"
                onClick={() => {
                  setDeleteModal(false);
                  setSelectedPostId(null);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-btn"
                onClick={confirmDeletePost}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Feed;