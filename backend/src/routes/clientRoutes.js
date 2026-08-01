const express = require('express');
const router = express.Router();
const {
  getMyProfile, getMyAssignedPlans, getMyWorkoutPlanDetail, getMyMealPlanDetail,
} = require('../controllers/clientController');
const { getMyProgress, logProgress } = require('../controllers/progressController');
const {
  getMyAppointmentsAsClient, bookAppointment, cancelMyAppointment,
} = require('../controllers/appointmentController');

const { getMyConversationAsClient, sendMessageToCoach } = require('../controllers/messageController');

const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('client'));

router.get('/profile', getMyProfile);
router.get('/assigned-plans', getMyAssignedPlans);
router.get('/workout-plans/:planId', getMyWorkoutPlanDetail);
router.get('/meal-plans/:planId', getMyMealPlanDetail);

router.get('/progress', getMyProgress);
router.post('/progress', logProgress);

router.get('/appointments', getMyAppointmentsAsClient);
router.post('/appointments', bookAppointment);
router.patch('/appointments/:id/cancel', cancelMyAppointment);

router.get('/messages', getMyConversationAsClient);
router.post('/messages', sendMessageToCoach);


module.exports = router;