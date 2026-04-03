const Club = require("../models/Club");
const Event = require("../models/Event");

const getEventsByClub = async (req, res) => {
  try {
    const { clubId } = req.params;
    const events = await Event.find({ clubId }).sort({ date: 1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch events." });
  }
};

const createEvent = async (req, res) => {
  try {
    const { title, date, description, clubId } = req.body;

    if (!title || !date || !description || !clubId) {
      return res.status(400).json({ message: "All event fields are required." });
    }

    const club = await Club.findById(clubId);
    if (!club) {
      return res.status(404).json({ message: "Club not found." });
    }

    const newEvent = await Event.create({
      title,
      date,
      description,
      clubId,
    });

    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ message: "Could not create event." });
  }
};

module.exports = { getEventsByClub, createEvent };
