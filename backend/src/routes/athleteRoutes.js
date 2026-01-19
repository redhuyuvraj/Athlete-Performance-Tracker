const express = require("express");
const router = express.Router();
const {
  createAthlete,
  getAthletes,
  getAthleteById,
  updateAthlete,
  deleteAthlete
} = require("../controllers/athleteController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.use(authenticate);

router.post("/", authorizeRoles("Coach"), createAthlete);
router.get("/", authorizeRoles("Coach", "Viewer"), getAthletes);
router.get("/:id", authorizeRoles("Coach", "Viewer"), getAthleteById);
router.put("/:id", authorizeRoles("Coach"), updateAthlete);
router.delete("/:id", authorizeRoles("Coach"), deleteAthlete);

module.exports = router;
