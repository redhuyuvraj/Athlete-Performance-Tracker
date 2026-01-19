const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const {
  getLeaderboard
} = require("../controllers/leaderboardController");

router.use(authenticate);
router.get("/", authorizeRoles("Coach", "Viewer"), getLeaderboard);

module.exports = router;
