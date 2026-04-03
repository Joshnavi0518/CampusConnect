const User = require("../models/User");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required." });
    }

    const user = await User.findOne({ username, password }).select("-password");
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    res.status(200).json({
      message: "Login successful.",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed." });
  }
};

module.exports = { login };
