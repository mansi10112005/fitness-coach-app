const express = require('express');
const router = express.Router();
const { getAssignedClients, getCoachStats, getClientDetail } = require('../controllers/coachController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/clients', getAssignedClients);
router.get('/stats', getCoachStats);
router.get('/clients/:clientId', getClientDetail);

module.exports = router;