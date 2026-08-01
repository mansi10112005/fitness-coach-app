const db = require('../config/db');

async function getAllPayments(req, res) {
  try {
    const [payments] = await db.query(`
      SELECT p.id, p.amount, p.status, p.paid_at,
             u.name as client_name, u.email as client_email,
             m.name as plan_name
      FROM payments p
      JOIN users u ON u.id = p.client_id
      JOIN memberships m ON m.id = p.membership_id
      ORDER BY p.paid_at DESC
    `);
    res.json(payments);
  } catch (err) {
    console.error('Get payments error:', err.message);
    res.status(500).json({ error: 'Failed to fetch payments' });
  }
}

module.exports = { getAllPayments };