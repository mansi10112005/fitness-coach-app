const express = require('express');
const router = express.Router();
const {
  getMyMealPlans, getMealPlanDetail, createMealPlan, deleteMealPlan, addMeal, deleteMeal,
} = require('../controllers/mealController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/', getMyMealPlans);
router.post('/', createMealPlan);
router.get('/:id', getMealPlanDetail);
router.delete('/:id', deleteMealPlan);

router.post('/:id/meals', addMeal);
router.delete('/meals/:mealId', deleteMeal);

module.exports = router;