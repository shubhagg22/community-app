import React from "react";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();

  return (
    <div style={s.container}>
      <div style={s.card}>
        <div style={s.icon}>🛠️</div>
        <h1 style={s.title}>DevCommunity</h1>
        <p style={s.subtitle}>Connect with developers, share your projects, and explore GitHub collaboration data.</p>
        <ul style={s.features}>
          <li>✅ Login securely with your GitHub account</li>
          <li>✅ View your repos and contribution stats</li>
          <li>✅ Share projects with the community</li>
          <li>✅ Visualize contributor activity</li>
        </ul>
        <button onClick={login} style={s.btn}>🐙 Login with GitHub</button>
        <p style={s.note}>We only request read access to your public repos.</p>
      </div>
    </div>
  );
};

const s = {
  container: { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" },
  card: { background: "#161b22", border: "1px solid #30363d", borderRadius: "12px", padding: "48px 40px", maxWidth: "440px", width: "100%", textAlign: "center" },
  icon: { fontSize: "48px", marginBottom: "16px" },
  title: { color: "#e6edf3", fontSize: "28px", margin: "0 0 12px" },
  subtitle: { color: "#8b949e", fontSize: "15px", lineHeight: "1.6", margin: "0 0 24px" },
  features: { textAlign: "left", color: "#cdd9e5", fontSize: "14px", lineHeight: "2", margin: "0 0 32px", paddingLeft: "20px" },
  btn: { width: "100%", padding: "14px", background: "#238636", color: "white", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer", fontWeight: "bold" },
  note: { color: "#8b949e", fontSize: "12px", marginTop: "16px" },
};

export default Login;
