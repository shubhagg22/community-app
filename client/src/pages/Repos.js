import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import api from "../utils/api";

const langColors = {
  JavaScript: "#f1e05a", TypeScript: "#2b7489", Python: "#3572A5",
  Java: "#b07219", Kotlin: "#F18E33", "C++": "#f34b7d",
  Go: "#00ADD8", Rust: "#dea584", Ruby: "#701516", default: "#8b949e",
};

const Repos = () => {
  const [repos, setRepos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [contributors, setContributors] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    api.get("/api/github/repos")
      .then(({ data }) => { if (data.success) setRepos(data.repos); })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const selectRepo = async (repo) => {
    setSelected(repo);
    setDetailLoading(true);
    setContributors([]);
    setActivity([]);
    try {
      const [cRes, aRes] = await Promise.all([
        api.get(`/api/github/repos/${repo.name}/contributors`),
        api.get(`/api/github/repos/${repo.name}/activity`),
      ]);
      if (cRes.data.success) setContributors(cRes.data.contributors);
      if (aRes.data.success && aRes.data.activity.length > 0) {
        setActivity(aRes.data.activity.slice(-16).map((w, i) => ({ week: `W${i + 1}`, commits: w.total })));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDetailLoading(false);
    }
  };

  if (loading) return <p style={s.loading}>Loading repositories...</p>;

  return (
    <div style={s.container}>
      <h1 style={s.pageTitle}>My Repositories</h1>
      <div style={s.layout}>

        <div style={s.repoList}>
          <p style={s.repoCount}>{repos.length} repositories</p>
          {repos.map((repo) => (
            <div
              key={repo.id}
              style={{ ...s.repoItem, ...(selected?.id === repo.id ? s.repoItemActive : {}) }}
              onClick={() => selectRepo(repo)}
            >
              <div style={s.repoItemHeader}>
                <span style={s.repoItemName}>{repo.name}</span>
                {repo.language && <span style={{ ...s.langDot, background: langColors[repo.language] || langColors.default }} />}
              </div>
              <p style={s.repoItemDesc}>{repo.description || "No description"}</p>
              <div style={s.repoItemMeta}>
                <span>⭐ {repo.stars}</span>
                <span>🍴 {repo.forks}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={s.detailPanel}>
          {!selected ? (
            <div style={s.placeholder}><p>👈 Select a repository to see details</p></div>
          ) : detailLoading ? (
            <p style={s.loading}>Loading details...</p>
          ) : (
            <>
              <div style={s.detailHeader}>
                <div>
                  <h2 style={s.detailName}>{selected.name}</h2>
                  <p style={s.detailDesc}>{selected.description || "No description"}</p>
                </div>
                <a href={selected.url} target="_blank" rel="noreferrer" style={s.viewOnGithub}>View on GitHub →</a>
              </div>

              <div style={s.metaRow}>
                {selected.language && (
                  <span style={s.metaBadge}>
                    <span style={{ color: langColors[selected.language] || langColors.default }}>●</span> {selected.language}
                  </span>
                )}
                <span style={s.metaBadge}>⭐ {selected.stars} stars</span>
                <span style={s.metaBadge}>🍴 {selected.forks} forks</span>
              </div>

              <div style={s.section}>
                <h3 style={s.sectionTitle}>Commit Activity (last 16 weeks)</h3>
                {activity.length === 0 ? (
                  <p style={s.noData}>No commit activity data available</p>
                ) : (
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={activity}>
                      <XAxis dataKey="week" tick={{ fill: "#8b949e", fontSize: 11 }} />
                      <YAxis tick={{ fill: "#8b949e", fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: "#161b22", border: "1px solid #30363d", color: "#e6edf3" }} />
                      <Bar dataKey="commits" radius={[3, 3, 0, 0]}>
                        {activity.map((entry, i) => <Cell key={i} fill={entry.commits > 0 ? "#238636" : "#21262d"} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              <div style={s.section}>
                <h3 style={s.sectionTitle}>Contributors ({contributors.length})</h3>
                {contributors.length === 0 ? (
                  <p style={s.noData}>No contributor data available</p>
                ) : (
                  <div style={s.contributorList}>
                    {contributors.map((c) => (
                      <a key={c.login} href={c.profileUrl} target="_blank" rel="noreferrer" style={s.contributorItem}>
                        <img src={c.avatarUrl} alt={c.login} style={s.contributorAvatar} />
                        <div style={s.contributorInfo}>
                          <span style={s.contributorName}>@{c.login}</span>
                          <span style={s.contributorCommits}>{c.contributions} commits</span>
                        </div>
                        <div style={s.contribBarWrap}>
                          <div style={{ ...s.contribBar, width: `${Math.min(100, (c.contributions / contributors[0].contributions) * 100)}%` }} />
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

const s = {
  container: { maxWidth: "1100px", margin: "0 auto", padding: "32px 16px" },
  pageTitle: { color: "#e6edf3", marginBottom: "24px", fontSize: "28px" },
  loading: { textAlign: "center", color: "#8b949e", marginTop: "80px" },
  layout: { display: "grid", gridTemplateColumns: "320px 1fr", gap: "24px", alignItems: "start" },
  repoList: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", overflow: "hidden" },
  repoCount: { color: "#8b949e", fontSize: "13px", padding: "12px 16px", margin: 0, borderBottom: "1px solid #30363d" },
  repoItem: { padding: "14px 16px", borderBottom: "1px solid #21262d", cursor: "pointer" },
  repoItemActive: { background: "#1f2937", borderLeft: "3px solid #58a6ff" },
  repoItemHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" },
  repoItemName: { color: "#58a6ff", fontWeight: "bold", fontSize: "14px" },
  langDot: { width: "10px", height: "10px", borderRadius: "50%", display: "inline-block" },
  repoItemDesc: { color: "#8b949e", fontSize: "12px", margin: "4px 0", lineHeight: "1.4", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" },
  repoItemMeta: { display: "flex", gap: "12px", color: "#8b949e", fontSize: "11px" },
  detailPanel: { background: "#161b22", border: "1px solid #30363d", borderRadius: "10px", padding: "24px", minHeight: "400px" },
  placeholder: { display: "flex", justifyContent: "center", alignItems: "center", height: "400px", color: "#8b949e" },
  detailHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" },
  detailName: { color: "#e6edf3", margin: "0 0 8px", fontSize: "22px" },
  detailDesc: { color: "#8b949e", margin: 0, fontSize: "14px" },
  viewOnGithub: { color: "#58a6ff", fontSize: "13px", textDecoration: "none", whiteSpace: "nowrap" },
  metaRow: { display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "24px" },
  metaBadge: { background: "#21262d", color: "#8b949e", padding: "4px 10px", borderRadius: "20px", fontSize: "12px" },
  section: { marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #30363d" },
  sectionTitle: { color: "#e6edf3", margin: "0 0 16px", fontSize: "16px" },
  noData: { color: "#8b949e", fontSize: "13px" },
  contributorList: { display: "flex", flexDirection: "column", gap: "10px" },
  contributorItem: { display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", padding: "8px", borderRadius: "6px", background: "#0d1117" },
  contributorAvatar: { width: "36px", height: "36px", borderRadius: "50%" },
  contributorInfo: { display: "flex", flexDirection: "column", minWidth: "120px" },
  contributorName: { color: "#58a6ff", fontSize: "13px", fontWeight: "bold" },
  contributorCommits: { color: "#8b949e", fontSize: "11px" },
  contribBarWrap: { flex: 1, height: "6px", background: "#21262d", borderRadius: "3px", overflow: "hidden" },
  contribBar: { height: "100%", background: "#238636", borderRadius: "3px" },
};

export default Repos;
