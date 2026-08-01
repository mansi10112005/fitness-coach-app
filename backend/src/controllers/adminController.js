const db = require('../config/db');

// ── Dashboard Stats ──────────────────────────────

async function getDashboardStats(req, res) {
  try {
    const [[{ totalClients }]] = await db.query(
      "SELECT COUNT(*) as totalClients FROM users WHERE role = 'client'"
    );
    const [[{ totalCoaches }]] = await db.query(
      "SELECT COUNT(*) as totalCoaches FROM users WHERE role = 'coach' AND is_approved = TRUE"
    );
    const [[{ pendingCoaches }]] = await db.query(
      "SELECT COUNT(*) as pendingCoaches FROM users WHERE role = 'coach' AND is_approved = FALSE"
    );
    const [[{ totalRevenue }]] = await db.query(
      "SELECT COALESCE(SUM(amount), 0) as totalRevenue FROM payments WHERE status = 'completed'"
    );

    const [monthlyGrowth] = await db.query(`
      SELECT 
        DATE_FORMAT(created_at, '%b') as month,
        COUNT(*) as count
      FROM users
      WHERE role = 'client' AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
      GROUP BY DATE_FORMAT(created_at, '%Y-%m'), DATE_FORMAT(created_at, '%b')
      ORDER BY MIN(created_at) ASC
    `);

    res.json({ totalClients, totalCoaches, pendingCoaches, totalRevenue, monthlyGrowth });
  } catch (err) {
    console.error('Dashboard stats error:', err.message);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
}

// ── Coach Management ──────────────────────────────

async function getAllCoaches(req, res) {
  try {
    const [coaches] = await db.query(`
      SELECT u.id, u.name, u.email, u.is_approved, u.created_at,
             cp.specialization, cp.years_experience
      FROM users u
      LEFT JOIN coach_profiles cp ON cp.user_id = u.id
      WHERE u.role = 'coach'
      ORDER BY u.created_at DESC
    `);
    res.json(coaches);
  } catch (err) {
    console.error('Get coaches error:', err.message);
    res.status(500).json({ error: 'Failed to fetch coaches' });
  }
}

async function getApprovedCoachesList(req, res) {
  try {
    const [coaches] = await db.query(
      "SELECT id, name FROM users WHERE role = 'coach' AND is_approved = TRUE ORDER BY name"
    );
    res.json(coaches);
  } catch (err) {
    console.error('Get coaches list error:', err.message);
    res.status(500).json({ error: 'Failed to fetch coaches list' });
  }
}

async function approveCoach(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.query(
      "UPDATE users SET is_approved = TRUE WHERE id = ? AND role = 'coach'",
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Coach not found' });
    }
    res.json({ message: 'Coach approved successfully' });
  } catch (err) {
    console.error('Approve coach error:', err.message);
    res.status(500).json({ error: 'Failed to approve coach' });
  }
}

async function deleteCoach(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM users WHERE id = ? AND role = 'coach'", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Coach not found' });
    }
    res.json({ message: 'Coach removed successfully' });
  } catch (err) {
    console.error('Delete coach error:', err.message);
    res.status(500).json({ error: 'Failed to delete coach' });
  }
}

// ── Client Management ──────────────────────────────

async function getAllClients(req, res) {
  try {
    const [clients] = await db.query(`
      SELECT u.id, u.name, u.email, u.created_at,
             cp.coach_id, coach.name as coach_name, cp.goal
      FROM users u
      LEFT JOIN client_profiles cp ON cp.user_id = u.id
      LEFT JOIN users coach ON coach.id = cp.coach_id
      WHERE u.role = 'client'
      ORDER BY u.created_at DESC
    `);
    res.json(clients);
  } catch (err) {
    console.error('Get clients error:', err.message);
    res.status(500).json({ error: 'Failed to fetch clients' });
  }
}

async function assignClientCoach(req, res) {
  try {
    const { id } = req.params;
    const { coachId } = req.body;

    const [existing] = await db.query('SELECT id FROM client_profiles WHERE user_id = ?', [id]);

    if (existing.length > 0) {
      await db.query('UPDATE client_profiles SET coach_id = ? WHERE user_id = ?', [coachId, id]);
    } else {
      await db.query('INSERT INTO client_profiles (user_id, coach_id) VALUES (?, ?)', [id, coachId]);
    }

    res.json({ message: 'Coach assigned successfully' });
  } catch (err) {
    console.error('Assign coach error:', err.message);
    res.status(500).json({ error: 'Failed to assign coach' });
  }
}

async function deleteClient(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM users WHERE id = ? AND role = 'client'", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Client not found' });
    }
    res.json({ message: 'Client removed successfully' });
  } catch (err) {
    console.error('Delete client error:', err.message);
    res.status(500).json({ error: 'Failed to delete client' });
  }
}

// ── Exports ──────────────────────────────

module.exports = {
  getDashboardStats,
  getAllCoaches,
  getApprovedCoachesList,
  approveCoach,
  deleteCoach,
  getAllClients,
  assignClientCoach,
  deleteClient,
};