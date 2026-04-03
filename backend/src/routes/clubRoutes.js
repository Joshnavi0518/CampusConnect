const express = require("express");
const { getClubs, createClub } = require("../controllers/clubController");
const { adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/clubs", getClubs);
router.post("/clubs", adminOnly, createClub);

module.exports = router;
