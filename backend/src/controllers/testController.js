const Test = require("../models/Test");

// Create Test
exports.createTest = async (req, res) => {
  try {
    const test = await Test.create(req.body);
    res.status(201).json(test);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message:
          "This test name already exists. Please use a different name or select the existing test when adding scores."
      });
    }

    res.status(400).json({ message: "Failed to create test. Please try again." });
  }
};

// Get All Tests
exports.getTests = async (req, res) => {
  try {
    const tests = await Test.find();
    res.status(200).json(tests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
