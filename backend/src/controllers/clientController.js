const db = require('../config/db');

async function getMyProfile(req, res) {
  try {
    const clientId = req.user.id;

    const [[profile]] = await db.query(`
      SELECT u.id, u.name, u.email, u.profile_image,
             cp.goal, cp.height_cm, cp.current_weight_kg, cp.coach_id,
             coach.name as coach_name, coach.email as coach_email
      FROM users u
      LEFT JOIN client_profiles cp ON cp.user_id = u.id
      LEFT JOIN users coach ON coach.id = cp.coach_id
      WHERE u.id = ?
    `, [clientId]);

    res.json(profile);
  } catch (err) {
    console.error('Get my profile error:', err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
}

async function getMyAssignedPlans(req, res) {
  try {
    const clientId = req.user.id;

    const [workoutPlans] = await db.query(`
      SELECT wa.id as assignment_id, wa.assigned_date, wp.id as plan_id, wp.title, wp.category, wp.description
      FROM workout_assignments wa
      JOIN workout_plans wp ON wp.id = wa.workout_plan_id
      WHERE wa.client_id = ?
      ORDER BY wa.assigned_date DESC
    `, [clientId]);

    const [mealPlans] = await db.query(`
      SELECT ma.id as assignment_id, ma.assigned_date, mp.id as plan_id, mp.title, mp.category
      FROM meal_assignments ma
      JOIN meal_plans mp ON mp.id = ma.meal_plan_id
      WHERE ma.client_id = ?
      ORDER BY ma.assigned_date DESC
    `, [clientId]);

    res.json({ workoutPlans, mealPlans });
  } catch (err) {
    console.error('Get my assigned plans error:', err);
    res.status(500).json({ error: 'Failed to fetch assigned plans' });
  }
}

async function getMyWorkoutPlanDetail(req, res) {
  try {
    const clientId = req.user.id;
    const { planId } = req.params;

    // Verify this plan is actually assigned to this client
    const [[assignment]] = await db.query(
      'SELECT id FROM workout_assignments WHERE client_id = ? AND workout_plan_id = ?',
      [clientId, planId]
    );
    if (!assignment) return res.status(404).json({ error: 'Plan not assigned to you' });

    const [[plan]] = await db.query('SELECT * FROM workout_plans WHERE id = ?', [planId]);
    const [exercises] = await db.query('SELECT * FROM exercises WHERE workout_plan_id = ? ORDER BY id ASC', [planId]);

    res.json({ ...plan, exercises });
  } catch (err) {
    console.error('Get my workout plan detail error:', err);
    res.status(500).json({ error: 'Failed to fetch plan detail' });
  }
}

async function getMyMealPlanDetail(req, res) {
  try {
    const clientId = req.user.id;
    const { planId } = req.params;

    const [[assignment]] = await db.query(
      'SELECT id FROM meal_assignments WHERE client_id = ? AND meal_plan_id = ?',
      [clientId, planId]
    );
    if (!assignment) return res.status(404).json({ error: 'Plan not assigned to you' });

    const [[plan]] = await db.query('SELECT * FROM meal_plans WHERE id = ?', [planId]);
    const [meals] = await db.query('SELECT * FROM meals WHERE meal_plan_id = ? ORDER BY id ASC', [planId]);

    res.json({ ...plan, meals });
  } catch (err) {
    console.error('Get my meal plan detail error:', err);
    res.status(500).json({ error: 'Failed to fetch plan detail' });
  }
}

module.exports = { getMyProfile, getMyAssignedPlans, getMyWorkoutPlanDetail, getMyMealPlanDetail };

