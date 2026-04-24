const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Meal = require('./models/Meal');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/fitsphere');

const meals = [
  {
    name: 'Oatmeal with Berries',
    calories: 300,
    protein: 10,
    carbs: 50,
    fat: 5,
    mealType: ['breakfast'],
    dietaryTags: ['vegan', 'vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Grilled Chicken Salad',
    calories: 450,
    protein: 35,
    carbs: 15,
    fat: 25,
    mealType: ['lunch', 'dinner'],
    dietaryTags: ['high-protein', 'gluten-free'],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Quinoa Bowl with Roasted Veggies',
    calories: 400,
    protein: 12,
    carbs: 60,
    fat: 12,
    mealType: ['lunch', 'dinner'],
    dietaryTags: ['vegan', 'vegetarian', 'gluten-free'],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Greek Yogurt with Almonds',
    calories: 200,
    protein: 15,
    carbs: 10,
    fat: 12,
    mealType: ['snack', 'breakfast'],
    dietaryTags: ['vegetarian', 'high-protein'],
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Salmon with Asparagus',
    calories: 500,
    protein: 40,
    carbs: 10,
    fat: 30,
    mealType: ['dinner'],
    dietaryTags: ['high-protein', 'pescatarian', 'gluten-free'],
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const seedDB = async () => {
  try {
    await Meal.deleteMany({});
    await Meal.insertMany(meals);
    console.log('Meals seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding DB:', error);
    process.exit(1);
  }
};

seedDB();
