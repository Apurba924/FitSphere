const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true },
  mealType: [{ type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'] }],
  dietaryTags: [{ type: String }], // e.g., 'vegan', 'high-protein'
  imageUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Meal', mealSchema);
