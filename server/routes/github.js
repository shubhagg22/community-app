const express = require("express");
const axios = require("axios");
const { isAuthenticated } = require("../middleware/auth");
const router = express.Router();

const githubAPI = (token) =>
  axios.create({
    baseURL: "https://api.github.com",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github.v3+json",
    },
  });

router.get("/repos", isAuthenticated, async (req, res) => {
  try {
    const { data } = await githubAPI(req.user.accessToken).get("/user/repos", {
      params: { sort: "updated", per_page: 30, visibility: "public" },
    });
    const repos = data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
    }));
    res.json({ success: true, repos });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch repos" });
  }
});

router.get("/repos/:repoName/contributors", isAuthenticated, async (req, res) => {
  try {
    const { data } = await githubAPI(req.user.accessToken).get(
      `/repos/${req.user.username}/${req.params.repoName}/contributors`,
      { params: { per_page: 20 } }
    );
    const contributors = data.map((c) => ({
      login: c.login,
      avatarUrl: c.avatar_url,
      profileUrl: c.html_url,
      contributions: c.contributions,
    }));
    res.json({ success: true, contributors });
  } catch (error) {
    if (error.response?.status === 404) return res.json({ success: true, contributors: [] });
    res.status(500).json({ success: false, message: "Failed to fetch contributors" });
  }
});

router.get("/repos/:repoName/activity", isAuthenticated, async (req, res) => {
  try {
    const { data } = await githubAPI(req.user.accessToken).get(
      `/repos/${req.user.username}/${req.params.repoName}/stats/commit_activity`
    );
    if (!data || data.length === 0) return res.json({ success: true, activity: [] });
    res.json({ success: true, activity: data });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch activity" });
  }
});

router.get("/profile", isAuthenticated, async (req, res) => {
  try {
    const { data } = await githubAPI(req.user.accessToken).get("/user");
    res.json({
      success: true,
      profile: {
        login: data.login,
        name: data.name,
        bio: data.bio,
        publicRepos: data.public_repos,
        followers: data.followers,
        following: data.following,
        avatarUrl: data.avatar_url,
        githubUrl: data.html_url,
        createdAt: data.created_at,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch profile" });
  }
});

module.exports = router;
