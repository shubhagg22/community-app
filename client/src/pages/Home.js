import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

const Home = () => {
  const { user, login } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", content: "", repoUrl: "" });
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      const { data } = await api.get("/api/posts");
      if (data.success) setPosts(data.posts);
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.post("/api/posts", form);
      if (data.success) {
        setPosts([data.post, ...posts]);
        setForm({ title: "", content: "", repoUrl: "" });
        setShowForm(false);
      }
    } catch {
      alert("Failed to create post.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (postId) => {
    if (!user) return login();
    try {
      const { data } = await api.patch(`/api/posts/${postId}/like`);
      if (data.success) {
        setPosts(posts.map((p) => p._id === postId ? { ...p, likes: Array(data.likesCount).fill(null) } : p));
      }
    } catch (error) {
      console.error("Like failed:", error);
    }
  };

  return (
    <div style={s.container}>
      <div style={s.header}>
        <h1 style={s.title}>Community Feed</h1>
        {user
          ? <button onClick={() => setShowForm(!showForm)} style={s.newPostBtn}>{showForm ? "Cancel" : "+ New Post"}</button>
          : <button onClick={login} style={s.loginBtn}>Login with GitHub to Post</button>
        }
      </div>

      {showForm && user && (
        <form onSubmit={handleSubmit} style={s.form}>
          <h3 style={{ margin: "0 0 16px", color: "#e6edf3" }}>Share with the community</h3>
          <input style={s.input} placeholder="Post title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea style={{ ...s.input, height: "100px", resize: "vertical" }} placeholder="What are you working on? *" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
          <input style={s.input} placeholder="GitHub repo URL (optional)" value={form.repoUrl} onChange={(e) => setForm({ ...form, repoUrl: e.target.value })} />
          <button type="submit" disabled={submitting} style={s.submitBtn}>{submitting ? "Posting..." : "Post"}</button>
        </form>
      )}

      {loading ? (
        <p style={s.loading}>Loading posts...</p>
      ) : posts.length === 0 ? (
        <div style={s.empty}><p>No posts yet. Be the first to share something!</p></div>
      ) : (
        posts.map((post) => (
          <div key={post._id} style={s.card}>
            <div style={s.postHeader}>
              <img src={post.author?.avatarUrl} alt={post.author?.username} style={s.avatar} />
              <div>
                <a href={post.author?.githubUrl} target="_blank" rel="noreferrer" style={s.authorName}>@{post.author?.username}</a>
                <p style={s.timeAgo}>{timeAgo(post.createdAt)}</p>
              </div>
            </div>
            <h2 style={s.postTitle}>{post.title}</h2>
            <p style={s.postContent}>{post.content}</p>
            {post.repoUrl && <a href={post.repoUrl} target="_blank" rel="noreferrer" style={s.repoLink}>🔗 View Repository</a>}
            <div style={s.postFooter}>
              <button onClick={() => handleLike(post._id)} style={s.likeBtn}>❤️ {post.likes?.length || 0}</button>
              <span style={s.commentCount}>💬 {post.comments?.length || 0} comments</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const s = {
  container: { maxWidth: "760px", margin: "0 auto", padding: "32px 16px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  title: { color: "#e6edf3", margin: 0, fontSize: "28px" },
  newPostBtn: { padding: "8px 18px", background: "#238636", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  loginBtn: { padding: "8px 18px", background: "#444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  form: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", padding: "24px", marginBottom: "24px" },
  input: { width: "100%", padding: "10px", marginBottom: "12px", background: "#0d1117", border: "1px solid #30363d", borderRadius: "6px", color: "#e6edf3", fontSize: "14px", boxSizing: "border-box" },
  submitBtn: { padding: "10px 24px", background: "#238636", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  loading: { color: "#8b949e", textAlign: "center", marginTop: "48px" },
  empty: { textAlign: "center", color: "#8b949e", marginTop: "64px" },
  card: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", padding: "20px", marginBottom: "16px" },
  postHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  avatar: { width: "40px", height: "40px", borderRadius: "50%" },
  authorName: { color: "#58a6ff", textDecoration: "none", fontWeight: "bold", fontSize: "14px" },
  timeAgo: { color: "#8b949e", fontSize: "12px", margin: "2px 0 0" },
  postTitle: { color: "#e6edf3", fontSize: "18px", margin: "0 0 8px" },
  postContent: { color: "#8b949e", fontSize: "14px", lineHeight: "1.6", margin: "0 0 12px" },
  repoLink: { color: "#58a6ff", fontSize: "13px", textDecoration: "none" },
  postFooter: { display: "flex", gap: "16px", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #30363d" },
  likeBtn: { background: "none", border: "none", color: "#8b949e", cursor: "pointer", fontSize: "14px" },
  commentCount: { color: "#8b949e", fontSize: "14px" },
};

export default Home;
