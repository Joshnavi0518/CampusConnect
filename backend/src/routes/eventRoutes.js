const express = require("express");
const {
  getEventsByClub,
  createEvent,
} = require("../controllers/eventController");
const { adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/events/:clubId", getEventsByClub);
router.post("/events", adminOnly, createEvent);

module.exports = router;
