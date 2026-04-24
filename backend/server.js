const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
  res.send('FitSphere API is running...');
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const foodRoutes = require('./routes/foodRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/recommendations', recommendationRoutes);

const PORT = process.env.PORT || 5000;

// Import MongoMemoryServer and Meal model for seeding
const { MongoMemoryServer } = require('mongodb-memory-server');
const Meal = require('./models/Meal');

// Seed data
const meals = [
  { name: 'Oatmeal with Berries', calories: 300, protein: 10, carbs: 50, fat: 5, mealType: ['breakfast'], dietaryTags: ['vegan', 'vegetarian'], imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { name: 'Grilled Chicken Salad', calories: 450, protein: 35, carbs: 15, fat: 25, mealType: ['lunch', 'dinner'], dietaryTags: ['high-protein', 'gluten-free'], imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { name: 'Quinoa Bowl with Roasted Veggies', calories: 400, protein: 12, carbs: 60, fat: 12, mealType: ['lunch', 'dinner'], dietaryTags: ['vegan', 'vegetarian', 'gluten-free'], imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { name: 'Greek Yogurt with Almonds', calories: 200, protein: 15, carbs: 10, fat: 12, mealType: ['snack', 'breakfast'], dietaryTags: ['vegetarian', 'high-protein'], imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { name: 'Salmon with Asparagus', calories: 500, protein: 40, carbs: 10, fat: 30, mealType: ['dinner'], dietaryTags: ['high-protein', 'pescatarian', 'gluten-free'], imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;
    
    // If no URI provided, use memory server
    if (!mongoUri) {
      const mongod = await MongoMemoryServer.create();
      mongoUri = mongod.getUri();
      console.log('Using in-memory MongoDB');
    }

    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    // Seed database
    const count = await Meal.countDocuments();
    if (count === 0) {
      await Meal.insertMany(meals);
      console.log('Database seeded with meals');
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
  }
};

connectDB();
