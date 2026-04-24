const User = require('../models/User');

// Calculate BMR and TDEE based on profile
const calculateDailyCalories = (user) => {
  if (!user.weight || !user.height || !user.age || !user.gender) return 2000; // default

  // Mifflin-St Jeor Equation
  let bmr;
  if (user.gender === 'male') {
    bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age + 5;
  } else {
    bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age - 161;
  }

  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };

  let tdee = bmr * (activityMultipliers[user.activityLevel] || 1.55);

  if (user.goal === 'loss') tdee -= 500;
  if (user.goal === 'gain') tdee += 500;

  return Math.round(tdee);
};

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.age = req.body.age || user.age;
      user.weight = req.body.weight || user.weight;
      user.height = req.body.height || user.height;
      user.gender = req.body.gender || user.gender;
      user.goal = req.body.goal || user.goal;
      user.activityLevel = req.body.activityLevel || user.activityLevel;
      user.dietaryPreferences = req.body.dietaryPreferences || user.dietaryPreferences;

      user.dailyCalorieRequirement = calculateDailyCalories(user);

      const updatedUser = await user.save();
      
      const userToReturn = updatedUser.toObject();
      delete userToReturn.password;
      
      res.json(userToReturn);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUserProfile, updateUserProfile };
