const User = require("../models/User");

// Simple role check using username+role headers to keep this project beginner-friendly.
const adminOnly = async (req, res, next) => {
  try {
    const username = req.headers["x-username"];
    const role = req.headers["x-user-role"];

    if (!username || !role) {
      return res.status(401).json({ message: "Missing auth headers." });
    }

    const user = await User.findOne({ username, role });
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only." });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: "Authorization failed." });
  }
};

module.exports = { adminOnly };
