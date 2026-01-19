const Athlete = require("../models/Athlete");

// Create Athlete
exports.createAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.create(req.body);
    res.status(201).json(athlete);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Get All Athletes
exports.getAthletes = async (req, res) => {
  try {
    const athletes = await Athlete.find().sort({ createdAt: -1 });
    res.status(200).json(athletes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get Athlete by ID
exports.getAthleteById = async (req, res) => {
  try {
    const athlete = await Athlete.findById(req.params.id);
    if (!athlete) {
      return res.status(404).json({ message: "Athlete not found" });
    }
    res.status(200).json(athlete);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Update Athlete
exports.updateAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(athlete);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Delete Athlete
exports.deleteAthlete = async (req, res) => {
  try {
    await Athlete.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Athlete deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
