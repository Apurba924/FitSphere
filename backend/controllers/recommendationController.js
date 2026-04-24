const Meal = require('../models/Meal');
const User = require('../models/User');

const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const hour = new Date().getHours();
    
    let mealType = 'snack';
    if (hour >= 5 && hour < 11) mealType = 'breakfast';
    else if (hour >= 11 && hour < 15) mealType = 'lunch';
    else if (hour >= 18 && hour < 22) mealType = 'dinner';

    let query = { mealType: mealType };

    // Apply dietary preferences if any
    if (user.dietaryPreferences && user.dietaryPreferences.length > 0) {
      query.dietaryTags = { $in: user.dietaryPreferences };
    }

    // Goal-based filtering (basic example)
    if (user.goal === 'loss') {
      query.calories = { $lt: 500 }; 
    } else if (user.goal === 'gain') {
      query.calories = { $gt: 600 };
    }

    const recommendations = await Meal.find(query).limit(5);

    // Mock context suggestions (weather/hydration)
    const contextSuggestions = {
      weather: 'It\'s hot outside! Remember to hydrate and maybe try a refreshing smoothie.',
      hydration: 'Have you drank 2 liters of water today?'
    };

    res.json({
      mealType,
      recommendations,
      contextSuggestions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendations };
