import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Droplets, Flame, Settings } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const summaryRes = await axios.get('/foods/summary');
        setSummary(summaryRes.data);

        const recRes = await axios.get('/recommendations');
        setRecommendations(recRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  const dailyGoal = user.dailyCalorieRequirement || 2000;
  const consumed = summary?.totalCalories || 0;
  const progress = Math.min((consumed / dailyGoal) * 100, 100);

  const chartData = [
    { name: 'Protein', value: summary?.totalProtein || 0, fill: '#ef4444' },
    { name: 'Carbs', value: summary?.totalCarbs || 0, fill: '#eab308' },
    { name: 'Fat', value: summary?.totalFat || 0, fill: '#3b82f6' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-healthGreen-600">
          <Settings className="h-4 w-4" /> Profile Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Calories Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-4 left-4 text-gray-400">
            <Flame className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-medium text-gray-500 mb-4">Daily Calories</h3>
          <div className="relative h-32 w-32 flex items-center justify-center rounded-full border-8 border-gray-50">
            <svg className="absolute inset-0 h-full w-full transform -rotate-90">
              <circle cx="60" cy="60" r="56" fill="none" stroke="#f3f4f6" strokeWidth="8" />
              <circle 
                cx="60" cy="60" r="56" fill="none" stroke="#22c55e" strokeWidth="8" 
                strokeDasharray="351" strokeDashoffset={351 - (351 * progress) / 100} 
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="text-center">
              <span className="text-2xl font-bold text-gray-900">{consumed}</span>
              <span className="block text-xs text-gray-500">/ {dailyGoal}</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            {dailyGoal - consumed > 0 ? `${dailyGoal - consumed} kcal remaining` : 'Goal reached!'}
          </p>
        </div>

        {/* Macros Chart Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 col-span-1 md:col-span-2">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Macronutrients Today (g)</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Smart Recommendations Section */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5 text-healthGreen-500" /> 
          Smart Suggestions for {recommendations?.mealType}
        </h2>
        
        {recommendations?.contextSuggestions && (
          <div className="bg-blue-50 text-blue-700 p-4 rounded-xl mb-6 flex items-start gap-3">
             <Droplets className="h-5 w-5 flex-shrink-0 mt-0.5" />
             <div>
               <p className="font-medium">Context Alert</p>
               <p className="text-sm">{recommendations.contextSuggestions.weather}</p>
             </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations?.recommendations.map((meal) => (
            <div key={meal._id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
              <div className="h-48 overflow-hidden">
                <img src={meal.imageUrl} alt={meal.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-1">{meal.name}</h3>
                <p className="text-healthGreen-600 font-semibold mb-3">{meal.calories} kcal</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span>P: {meal.protein}g</span>
                  <span>C: {meal.carbs}g</span>
                  <span>F: {meal.fat}g</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {meal.dietaryTags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md capitalize">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
