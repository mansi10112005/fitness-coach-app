const express = require('express');
const router = express.Router();
const {
  getMyWorkoutPlans, getWorkoutPlanDetail, createWorkoutPlan, deleteWorkoutPlan,
  addExercise, deleteExercise,
} = require('../controllers/workoutController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/', getMyWorkoutPlans);
router.post('/', createWorkoutPlan);
router.get('/:id', getWorkoutPlanDetail);
router.delete('/:id', deleteWorkoutPlan);

router.post('/:id/exercises', addExercise);
router.delete('/exercises/:exerciseId', deleteExercise);

module.exports = router;