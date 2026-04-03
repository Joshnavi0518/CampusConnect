const User = require("../models/User");

const seedDefaultUsers = async () => {
  const defaults = [
    { username: "admin", password: "admin123", role: "admin" },
    { username: "student", password: "user123", role: "user" },
  ];

  for (const user of defaults) {
    const exists = await User.findOne({ username: user.username });
    if (!exists) {
      await User.create(user);
      console.log(`Created default ${user.role}: ${user.username}`);
    }
  }
};

module.exports = seedDefaultUsers;
