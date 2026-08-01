const express = require('express');
const router = express.Router();
const {
  getMyAppointments, createAppointment, updateAppointmentStatus, deleteAppointment,
} = require('../controllers/appointmentController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/', getMyAppointments);
router.post('/', createAppointment);
router.patch('/:id/status', updateAppointmentStatus);
router.delete('/:id', deleteAppointment);

module.exports = router;