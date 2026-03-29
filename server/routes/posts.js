const express = require("express");
const Post = require("../models/Post");
const { isAuthenticated } = require("../middleware/auth");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("author", "username avatarUrl githubUrl")
      .populate("comments.author", "username avatarUrl");
    res.json({ success: true, posts });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch posts" });
  }
});

router.post("/", isAuthenticated, async (req, res) => {
  try {
    const { title, content, repoUrl, tags } = req.body;
    if (!title || !content)
      return res.status(400).json({ success: false, message: "Title and content are required" });

    const post = await Post.create({
      author: req.user._id,
      title: title.trim(),
      content: content.trim(),
      repoUrl: repoUrl?.trim() || "",
      tags: tags || [],
    });
    await post.populate("author", "username avatarUrl githubUrl");
    res.status(201).json({ success: true, post });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to create post" });
  }
});

router.patch("/:id/like", isAuthenticated, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();
    res.json({ success: true, likesCount: post.likes.length, liked: !alreadyLiked });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to toggle like" });
  }
});

router.post("/:id/comments", isAuthenticated, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content)
      return res.status(400).json({ success: false, message: "Comment content required" });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    post.comments.push({ author: req.user._id, content: content.trim() });
    await post.save();
    await post.populate("comments.author", "username avatarUrl");

    const newComment = post.comments[post.comments.length - 1];
    res.status(201).json({ success: true, comment: newComment });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add comment" });
  }
});

module.exports = router;
