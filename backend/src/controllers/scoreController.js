const Score = require("../models/Score");
const Test = require("../models/Test");
const { normalizeScoreById } = require("../utils/scoring");

// Add Score
exports.addScore = async (req, res) => {
  try {
    const { athleteId, testId, value } = req.body;

    if (!athleteId || !testId || value === undefined) {
      return res.status(400).json({ message: "athleteId, testId, and value are required" });
    }

    // Normalize the score based on test type
    const normalizedValue = await normalizeScoreById(testId, parseFloat(value));

    const score = await Score.create({
      athleteId,
      testId,
      value: parseFloat(value),
      normalizedValue
    });

    res.status(201).json(score);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get Scores by Athlete
exports.getScoresByAthlete = async (req, res) => {
  try {
    const scores = await Score.find({ athleteId: req.params.athleteId })
      .populate("testId", "testName unit");

    res.status(200).json(scores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
