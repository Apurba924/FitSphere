import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2 } from 'lucide-react';

const FoodTracker = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    foodName: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: 'lunch'
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const res = await axios.get('/foods');
      setLogs(res.data);
    } catch (error) {
      console.error('Error fetching logs', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/foods', {
        ...formData,
        calories: Number(formData.calories),
        protein: Number(formData.protein) || 0,
        carbs: Number(formData.carbs) || 0,
        fat: Number(formData.fat) || 0,
      });
      setLogs([res.data, ...logs]);
      setFormData({ foodName: '', calories: '', protein: '', carbs: '', fat: '', mealType: 'lunch' });
    } catch (error) {
      console.error('Error adding log', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/foods/${id}`);
      setLogs(logs.filter(log => log._id !== id));
    } catch (error) {
      console.error('Error deleting log', error);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading logs...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Food Tracker</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">Add a Meal</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
            <input 
              required type="text" name="foodName" value={formData.foodName} onChange={handleChange}
              className="w-full rounded-lg border-gray-300 border py-2 px-3 focus:ring-2 focus:ring-healthGreen-500 focus:outline-none" 
              placeholder="e.g. Grilled Chicken Salad"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Calories (kcal)</label>
            <input 
              required type="number" name="calories" value={formData.calories} onChange={handleChange}
              className="w-full rounded-lg border-gray-300 border py-2 px-3 focus:ring-2 focus:ring-healthGreen-500 focus:outline-none" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Meal Type</label>
            <select 
              name="mealType" value={formData.mealType} onChange={handleChange}
              className="w-full rounded-lg border-gray-300 border py-2 px-3 focus:ring-2 focus:ring-healthGreen-500 focus:outline-none"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2 md:col-span-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Protein (g)</label>
              <input type="number" name="protein" value={formData.protein} onChange={handleChange} className="w-full rounded-lg border-gray-300 border py-2 px-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Carbs (g)</label>
              <input type="number" name="carbs" value={formData.carbs} onChange={handleChange} className="w-full rounded-lg border-gray-300 border py-2 px-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fat (g)</label>
              <input type="number" name="fat" value={formData.fat} onChange={handleChange} className="w-full rounded-lg border-gray-300 border py-2 px-3" />
            </div>
          </div>
          <div className="md:col-span-2 mt-2">
            <button type="submit" className="w-full bg-healthGreen-500 hover:bg-healthGreen-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
              <Plus className="h-5 w-5" /> Add Food Log
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">History</h2>
        </div>
        <ul className="divide-y divide-gray-100">
          {logs.length === 0 ? (
            <li className="px-6 py-8 text-center text-gray-500">No foods logged yet.</li>
          ) : (
            logs.map(log => (
              <li key={log._id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <h3 className="font-medium text-gray-900">{log.foodName}</h3>
                  <div className="flex gap-3 text-sm text-gray-500 mt-1">
                    <span className="capitalize text-healthGreen-600 font-medium">{log.mealType}</span>
                    <span>•</span>
                    <span>{new Date(log.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className="block font-bold text-gray-900">{log.calories} kcal</span>
                    <span className="block text-xs text-gray-500">P:{log.protein} C:{log.carbs} F:{log.fat}</span>
                  </div>
                  <button onClick={() => handleDelete(log._id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default FoodTracker;
