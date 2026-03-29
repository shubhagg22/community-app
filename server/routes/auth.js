const express = require("express");
const passport = require("passport");
const router = express.Router();

router.get("/github", passport.authenticate("github"));

router.get(
  "/github/callback",
  passport.authenticate("github", {
    failureRedirect: `${process.env.CLIENT_URL}/login?error=auth_failed`,
  }),
  (req, res) => {
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  }
);

router.get("/me", (req, res) => {
  if (req.isAuthenticated()) {
    const { accessToken, ...safeUser } = req.user.toObject();
    return res.json({ success: true, user: safeUser });
  }
  return res.json({ success: false, user: null });
});

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ success: true, message: "Logged out" });
  });
});

module.exports = router;
