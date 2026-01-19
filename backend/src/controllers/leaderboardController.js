const Athlete = require("../models/Athlete");
const Score = require("../models/Score");


const getBadge = (rank) => {
  if (rank <= 3) {
    return "Level 1 Athlete";
  } else if (rank <= 10) {
    return "Level 2 Athlete";
  } else {
    return "Participant";
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const athletes = await Athlete.find();

    const leaderboard = [];

    for (let athlete of athletes) {
      const scores = await Score.find({ athleteId: athlete._id });

      // Use normalizedValue instead of raw value
      let totalScore = 0;
      scores.forEach(score => {
        totalScore += score.normalizedValue || score.value; 
      });

      leaderboard.push({
        athleteId: athlete._id,
        name: athlete.name,
        totalScore: Math.round(totalScore * 100) / 100 
      });
    }

    // Sort by totalScore descending
    leaderboard.sort((a, b) => b.totalScore - a.totalScore);

    // Add rank and badge to each entry
    const leaderboardWithBadges = leaderboard.map((entry, index) => ({
      ...entry,
      rank: index + 1,
      badge: getBadge(index + 1)
    }));

    res.status(200).json(leaderboardWithBadges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
