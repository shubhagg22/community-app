import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav style={s.nav}>
      <div style={s.brand} onClick={() => navigate("/")}>🛠️ DevCommunity</div>
      <div style={s.links}>
        <Link to="/" style={s.link}>Feed</Link>
        {user ? (
          <>
            <Link to="/dashboard" style={s.link}>Dashboard</Link>
            <Link to="/repos" style={s.link}>My Repos</Link>
            <span style={s.username}>@{user.username}</span>
            <img src={user.avatarUrl} alt="avatar" style={s.avatar} />
            <button onClick={logout} style={s.btn}>Logout</button>
          </>
        ) : (
          <button onClick={login} style={{ ...s.btn, background: "#238636" }}>Login with GitHub</button>
        )}
      </div>
    </nav>
  );
};

const s = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 32px", background: "#24292e", color: "white", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" },
  brand: { fontSize: "20px", fontWeight: "bold", cursor: "pointer", color: "white" },
  links: { display: "flex", alignItems: "center", gap: "20px" },
  link: { color: "#ccc", textDecoration: "none", fontSize: "14px" },
  username: { color: "#58a6ff", fontSize: "14px" },
  avatar: { width: "32px", height: "32px", borderRadius: "50%", border: "2px solid #58a6ff" },
  btn: { padding: "6px 14px", background: "#444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px" },
};

export default Navbar;
