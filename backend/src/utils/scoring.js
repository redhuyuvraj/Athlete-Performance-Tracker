const Test = require("../models/Test");

const normalizeScore = async (test, rawValue) => {
  if (!test || typeof rawValue !== "number") {
    return 0;
  }

  switch (test.type) {
    case "time":
   
      return Math.max(0, 100 - rawValue * 10);

    case "distance":
      return rawValue * 2;

    case "generic":
    default:
      return rawValue;
  }
};


//Normalizes score when testId is provided (fetches test first)
 
const normalizeScoreById = async (testId, rawValue) => {
  try {
    const test = await Test.findById(testId);
    if (!test) {
      return rawValue;
    }
    return await normalizeScore(test, rawValue);
  } catch (error) {
    console.error("Error normalizing score:", error);
    return rawValue;
  }
};

module.exports = {
  normalizeScore,
  normalizeScoreById
};
