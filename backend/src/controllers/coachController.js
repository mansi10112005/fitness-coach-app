const db = require('../config/db');

async function getAssignedClients(req, res) {
  try {
    const coachId = req.user.id;

    const [clients] = await db.query(`
      SELECT u.id, u.name, u.email, u.profile_image,
             cp.goal, cp.current_weight_kg, cp.height_cm
      FROM client_profiles cp
      JOIN users u ON u.id = cp.user_id
      WHERE cp.coach_id = ?
      ORDER BY u.name ASC
    `, [coachId]);

    res.json(clients);
  } catch (err) {
    console.error('Get assigned clients error:', err.message);
    res.status(500).json({ error: 'Failed to fetch assigned clients' });
  }
}

async function getCoachStats(req, res) {
  try {
    const coachId = req.user.id;

    const [[{ totalClients }]] = await db.query(
      'SELECT COUNT(*) as totalClients FROM client_profiles WHERE coach_id = ?',
      [coachId]
    );
    const [[{ totalWorkoutPlans }]] = await db.query(
      'SELECT COUNT(*) as totalWorkoutPlans FROM workout_plans WHERE coach_id = ?',
      [coachId]
    );
    const [[{ totalMealPlans }]] = await db.query(
      'SELECT COUNT(*) as totalMealPlans FROM meal_plans WHERE coach_id = ?',
      [coachId]
    );
    const [[{ upcomingAppointments }]] = await db.query(
      "SELECT COUNT(*) as upcomingAppointments FROM appointments WHERE coach_id = ? AND appointment_date >= NOW() AND status IN ('pending','confirmed')",
      [coachId]
    );

    res.json({ totalClients, totalWorkoutPlans, totalMealPlans, upcomingAppointments });
  } catch (err) {
    console.error('Get coach stats error:', err.message);
    res.status(500).json({ error: 'Failed to fetch coach stats' });
  }
}

async function getClientDetail(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;

    const [[client]] = await db.query(`
      SELECT u.id, u.name, u.email, u.created_at,
             cp.goal, cp.height_cm, cp.current_weight_kg
      FROM client_profiles cp
      JOIN users u ON u.id = cp.user_id
      WHERE cp.user_id = ? AND cp.coach_id = ?
    `, [clientId, coachId]);

    if (!client) {
      return res.status(404).json({ error: 'Client not found or not assigned to you' });
    }

    res.json(client);
  } catch (err) {
    console.error('Get client detail error:', err.message);
    res.status(500).json({ error: 'Failed to fetch client detail' });
  }
}

module.exports = { getAssignedClients, getCoachStats, getClientDetail };

