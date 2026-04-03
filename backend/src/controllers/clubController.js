const Club = require("../models/Club");

const getClubs = async (_req, res) => {
  try {
    const clubs = await Club.find().sort({ createdAt: -1 });
    res.status(200).json(clubs);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch clubs." });
  }
};

const createClub = async (req, res) => {
  try {
    const { name, category, description } = req.body;

    if (!name || !category || !description) {
      return res.status(400).json({ message: "All club fields are required." });
    }

    const newClub = await Club.create({ name, category, description });
    res.status(201).json(newClub);
  } catch (error) {
    res.status(500).json({ message: "Could not create club." });
  }
};

module.exports = { getClubs, createClub };
