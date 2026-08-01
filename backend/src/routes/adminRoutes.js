const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllCoaches,
  getApprovedCoachesList,
  approveCoach,
  deleteCoach,
  getAllClients,
  assignClientCoach,
  deleteClient,
} = require('../controllers/adminController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('admin'));

// Dashboard
router.get('/stats', getDashboardStats);

// Coaches
router.get('/coaches', getAllCoaches);
router.get('/coaches/approved', getApprovedCoachesList);
router.patch('/coaches/:id/approve', approveCoach);
router.delete('/coaches/:id', deleteCoach);

// Clients
router.get('/clients', getAllClients);
router.patch('/clients/:id/assign-coach', assignClientCoach);
router.delete('/clients/:id', deleteClient);

module.exports = router;