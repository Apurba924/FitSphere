const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number },
  weight: { type: Number }, // in kg
  height: { type: Number }, // in cm
  gender: { type: String, enum: ['male', 'female', 'other'] },
  goal: { type: String, enum: ['loss', 'maintenance', 'gain'], default: 'maintenance' },
  activityLevel: { type: String, enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'], default: 'moderate' },
  dietaryPreferences: [{ type: String }], // e.g., 'vegan', 'vegetarian', 'gluten-free'
  dailyCalorieRequirement: { type: Number, default: 2000 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
