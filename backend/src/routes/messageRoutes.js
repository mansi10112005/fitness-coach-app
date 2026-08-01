const express = require('express');
const router = express.Router();
const { getConversationsList, getConversation, sendMessage } = require('../controllers/messageController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken, requireRole('coach'));

router.get('/', getConversationsList);
router.get('/:clientId', getConversation);
router.post('/:clientId', sendMessage);

module.exports = router;