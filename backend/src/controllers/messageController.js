const db = require('../config/db');

// List all clients this coach can message, with last message preview + unread count
async function getConversationsList(req, res) {
  try {
    const coachId = req.user.id;

    const [conversations] = await db.query(`
      SELECT 
        u.id as client_id,
        u.name as client_name,
        (SELECT message_text FROM messages 
         WHERE (sender_id = ? AND receiver_id = u.id) OR (sender_id = u.id AND receiver_id = ?)
         ORDER BY sent_at DESC LIMIT 1) as last_message,
        (SELECT sent_at FROM messages 
         WHERE (sender_id = ? AND receiver_id = u.id) OR (sender_id = u.id AND receiver_id = ?)
         ORDER BY sent_at DESC LIMIT 1) as last_message_at,
        (SELECT COUNT(*) FROM messages 
         WHERE sender_id = u.id AND receiver_id = ? AND is_read = FALSE) as unread_count
      FROM client_profiles cp
      JOIN users u ON u.id = cp.user_id
      WHERE cp.coach_id = ?
      ORDER BY last_message_at IS NULL, last_message_at DESC
    `, [coachId, coachId, coachId, coachId, coachId, coachId]);

    res.json(conversations);
  } catch (err) {
    console.error('Get conversations error:', err);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
}

async function getConversation(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;

    const [[client]] = await db.query(
      'SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?',
      [clientId, coachId]
    );
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [messages] = await db.query(`
      SELECT id, sender_id, receiver_id, message_text, is_read, sent_at
      FROM messages
      WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
      ORDER BY sent_at ASC
    `, [coachId, clientId, clientId, coachId]);

    // Mark client's messages as read now that the coach is viewing them
    await db.query(
      'UPDATE messages SET is_read = TRUE WHERE sender_id = ? AND receiver_id = ? AND is_read = FALSE',
      [clientId, coachId]
    );

    res.json(messages);
  } catch (err) {
    console.error('Get conversation error:', err);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
}

async function sendMessage(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;
    const { messageText } = req.body;

    if (!messageText?.trim()) return res.status(400).json({ error: 'Message cannot be empty' });

    const [[client]] = await db.query(
      'SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?',
      [clientId, coachId]
    );
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [result] = await db.query(
      'INSERT INTO messages (sender_id, receiver_id, message_text) VALUES (?, ?, ?)',
      [coachId, clientId, messageText.trim()]
    );

    res.status(201).json({ id: result.insertId, sender_id: coachId, receiver_id: Number(clientId), message_text: messageText.trim(), sent_at: new Date() });
  } catch (err) {
    console.error('Send message error:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
}

async function getMyConversationAsClient(req, res) {
  try {
    const clientId = req.user.id;

    const [[profile]] = await db.query('SELECT coach_id FROM client_profiles WHERE user_id = ?', [clientId]);
    if (!profile?.coach_id) {
      return res.json({ coachId: null, coachName: null, messages: [] });
    }

    const coachId = profile.coach_id;

    const [[coach]] = await db.query('SELECT name FROM users WHERE id = ?', [coachId]);

    const [messages] = await db.query(`
      SELECT id, sender_id, receiver_id, message_text, is_read, sent_at
      FROM messages
      WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
      ORDER BY sent_at ASC
    `, [clientId, coachId, coachId, clientId]);

    // Mark coach's messages as read now that the client is viewing them
    await db.query(
      'UPDATE messages SET is_read = TRUE WHERE sender_id = ? AND receiver_id = ? AND is_read = FALSE',
      [coachId, clientId]
    );

    res.json({ coachId, coachName: coach?.name, messages });
  } catch (err) {
    console.error('Get client conversation error:', err);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
}

async function sendMessageToCoach(req, res) {
  try {
    const clientId = req.user.id;
    const { messageText } = req.body;

    if (!messageText?.trim()) return res.status(400).json({ error: 'Message cannot be empty' });

    const [[profile]] = await db.query('SELECT coach_id FROM client_profiles WHERE user_id = ?', [clientId]);
    if (!profile?.coach_id) return res.status(400).json({ error: 'You do not have an assigned coach yet' });

    const [result] = await db.query(
      'INSERT INTO messages (sender_id, receiver_id, message_text) VALUES (?, ?, ?)',
      [clientId, profile.coach_id, messageText.trim()]
    );

    res.status(201).json({ id: result.insertId, sender_id: clientId, receiver_id: profile.coach_id, message_text: messageText.trim(), sent_at: new Date() });
  } catch (err) {
    console.error('Send message to coach error:', err);
    res.status(500).json({ error: 'Failed to send message' });
  }
}

module.exports = { getConversationsList, getConversation, sendMessage, getMyConversationAsClient, sendMessageToCoach };

