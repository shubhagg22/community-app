const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    githubId: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    displayName: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },
    email: { type: String, default: "" },
    githubUrl: { type: String, default: "" },
    accessToken: { type: String, required: true },
    bio: { type: String, default: "", maxlength: 300 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
