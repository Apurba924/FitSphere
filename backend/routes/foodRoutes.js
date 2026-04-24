const express = require('express');
const router = express.Router();
const { getFoodLogs, getDailySummary, addFoodLog, deleteFoodLog } = require('../controllers/foodController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getFoodLogs)
  .post(protect, addFoodLog);

router.get('/summary', protect, getDailySummary);
router.delete('/:id', protect, deleteFoodLog);

module.exports = router;
