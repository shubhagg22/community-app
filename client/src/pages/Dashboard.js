import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";

const StatCard = ({ label, value, color }) => (
  <div style={{ ...s.statCard, borderTop: `3px solid ${color}` }}>
    <p style={s.statValue}>{value ?? "—"}</p>
    <p style={s.statLabel}>{label}</p>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          api.get("/api/github/profile"),
          api.get("/api/github/repos"),
        ]);
        if (profileRes.data.success) setProfile(profileRes.data.profile);
        if (reposRes.data.success) setRepos(reposRes.data.repos.slice(0, 6));
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p style={s.loading}>Loading your dashboard...</p>;

  return (
    <div style={s.container}>
      <div style={s.profileHeader}>
        <img src={user.avatarUrl} alt="avatar" style={s.avatar} />
        <div>
          <h1 style={s.name}>{profile?.name || user.username}</h1>
          <p style={s.username}>@{user.username}</p>
          {profile?.bio && <p style={s.bio}>{profile.bio}</p>}
          <a href={profile?.githubUrl} target="_blank" rel="noreferrer" style={s.githubLink}>View GitHub Profile →</a>
        </div>
      </div>

      <div style={s.statsRow}>
        <StatCard label="Public Repos" value={profile?.publicRepos} color="#238636" />
        <StatCard label="Followers" value={profile?.followers} color="#58a6ff" />
        <StatCard label="Following" value={profile?.following} color="#bc8cff" />
        <StatCard label="Member Since" value={profile?.createdAt ? new Date(profile.createdAt).getFullYear() : "—"} color="#f0883e" />
      </div>

      <div style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Recent Repositories</h2>
          <Link to="/repos" style={s.viewAll}>View all →</Link>
        </div>
        <div style={s.repoGrid}>
          {repos.map((repo) => (
            <div key={repo.id} style={s.repoCard}>
              <a href={repo.url} target="_blank" rel="noreferrer" style={s.repoName}>{repo.name}</a>
              <p style={s.repoDesc}>{repo.description || "No description"}</p>
              <div style={s.repoMeta}>
                {repo.language && <span style={s.language}>● {repo.language}</span>}
                <span style={s.stars}>⭐ {repo.stars}</span>
                <span style={s.forks}>🍴 {repo.forks}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const s = {
  container: { maxWidth: "960px", margin: "0 auto", padding: "32px 16px" },
  loading: { textAlign: "center", color: "#8b949e", marginTop: "80px" },
  profileHeader: { display: "flex", gap: "24px", alignItems: "flex-start", marginBottom: "32px", background: "#161b22", padding: "24px", borderRadius: "10px", border: "1px solid #30363d" },
  avatar: { width: "80px", height: "80px", borderRadius: "50%", border: "3px solid #58a6ff" },
  name: { color: "#e6edf3", margin: "0 0 4px", fontSize: "24px" },
  username: { color: "#8b949e", margin: "0 0 8px", fontSize: "16px" },
  bio: { color: "#cdd9e5", margin: "0 0 8px", fontSize: "14px" },
  githubLink: { color: "#58a6ff", fontSize: "14px" },
  statsRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" },
  statCard: { background: "#161b22", border: "1px solid #30363d", borderRadius: "8px", padding: "16px", textAlign: "center" },
  statValue: { color: "#e6edf3", fontSize: "28px", fontWeight: "bold", margin: "0 0 4px" },
  statLabel: { color: "#8b949e", fontSize: "13px", margin: 0 },
  section: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", padding: "24px" },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  sectionTitle: { color: "#e6edf3", margin: 0, fontSize: "18px" },
  viewAll: { color: "#58a6ff", fontSize: "14px", textDecoration: "none" },
  repoGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" },
  repoCard: { background: "#0d1117", border: "1px solid #30363d", borderRadius: "8px", padding: "16px" },
  repoName: { color: "#58a6ff", textDecoration: "none", fontWeight: "bold", fontSize: "15px" },
  repoDesc: { color: "#8b949e", fontSize: "13px", margin: "8px 0", lineHeight: "1.5" },
  repoMeta: { display: "flex", gap: "12px", alignItems: "center" },
  language: { color: "#8b949e", fontSize: "12px" },
  stars: { color: "#8b949e", fontSize: "12px" },
  forks: { color: "#8b949e", fontSize: "12px" },
};

export default Dashboard;
