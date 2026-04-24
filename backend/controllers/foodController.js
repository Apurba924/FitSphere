const FoodLog = require('../models/FoodLog');

const getFoodLogs = async (req, res) => {
  try {
    const logs = await FoodLog.find({ user: req.user._id }).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDailySummary = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const logs = await FoodLog.find({
      user: req.user._id,
      date: { $gte: today }
    });

    const totalCalories = logs.reduce((acc, log) => acc + log.calories, 0);
    const totalProtein = logs.reduce((acc, log) => acc + log.protein, 0);
    const totalCarbs = logs.reduce((acc, log) => acc + log.carbs, 0);
    const totalFat = logs.reduce((acc, log) => acc + log.fat, 0);

    res.json({
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      logs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addFoodLog = async (req, res) => {
  const { foodName, calories, protein, carbs, fat, mealType } = req.body;

  try {
    const log = new FoodLog({
      user: req.user._id,
      foodName,
      calories,
      protein,
      carbs,
      fat,
      mealType
    });

    const createdLog = await log.save();
    res.status(201).json(createdLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteFoodLog = async (req, res) => {
  try {
    const log = await FoodLog.findById(req.params.id);

    if (log && log.user.toString() === req.user._id.toString()) {
      await log.deleteOne();
      res.json({ message: 'Food log removed' });
    } else {
      res.status(404).json({ message: 'Food log not found or unauthorized' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFoodLogs, getDailySummary, addFoodLog, deleteFoodLog };
