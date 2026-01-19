const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const {
  addScore,
  getScoresByAthlete
} = require("../controllers/scoreController");

router.use(authenticate);

router.post("/", authorizeRoles("Coach"), addScore);
router.get("/:athleteId", authorizeRoles("Coach", "Viewer"), getScoresByAthlete);

module.exports = router;
