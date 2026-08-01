const express = require('express');
const router = express.Router();
const {
  getClientAssignments, assignWorkoutPlan, assignMealPlan, unassignWorkoutPlan, unassignMealPlan,
} = require('../controllers/assignmentController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/clients/:clientId', getClientAssignments);
router.post('/clients/:clientId/workout', assignWorkoutPlan);
router.post('/clients/:clientId/meal', assignMealPlan);
router.delete('/workout/:assignmentId', unassignWorkoutPlan);
router.delete('/meal/:assignmentId', unassignMealPlan);

module.exports = router;