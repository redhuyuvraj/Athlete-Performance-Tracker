const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const {
  createTest,
  getTests
} = require("../controllers/testController");

router.use(authenticate);

router.post("/", authorizeRoles("Coach"), createTest);
router.get("/", authorizeRoles("Coach", "Viewer"), getTests);

module.exports = router;
