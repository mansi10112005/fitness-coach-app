const db = require('../config/db');

async function getClientAssignments(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;

    // Verify this client actually belongs to this coach
    const [[client]] = await db.query(
      'SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?',
      [clientId, coachId]
    );
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [workoutPlans] = await db.query(`
      SELECT wa.id as assignment_id, wa.assigned_date, wp.id as plan_id, wp.title, wp.category
      FROM workout_assignments wa
      JOIN workout_plans wp ON wp.id = wa.workout_plan_id
      WHERE wa.client_id = ? AND wp.coach_id = ?
      ORDER BY wa.assigned_date DESC
    `, [clientId, coachId]);

    const [mealPlans] = await db.query(`
      SELECT ma.id as assignment_id, ma.assigned_date, mp.id as plan_id, mp.title, mp.category
      FROM meal_assignments ma
      JOIN meal_plans mp ON mp.id = ma.meal_plan_id
      WHERE ma.client_id = ? AND mp.coach_id = ?
      ORDER BY ma.assigned_date DESC
    `, [clientId, coachId]);

    res.json({ workoutPlans, mealPlans });
  } catch (err) {
    console.error('Get client assignments error:', err);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
}

async function assignWorkoutPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;
    const { workoutPlanId } = req.body;

    // Verify both the client belongs to this coach AND the plan belongs to this coach
    const [[client]] = await db.query('SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?', [clientId, coachId]);
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [[plan]] = await db.query('SELECT id FROM workout_plans WHERE id = ? AND coach_id = ?', [workoutPlanId, coachId]);
    if (!plan) return res.status(404).json({ error: 'Workout plan not found' });

    // Avoid duplicate assignment of the exact same plan to the same client
    const [[existing]] = await db.query(
      'SELECT id FROM workout_assignments WHERE client_id = ? AND workout_plan_id = ?',
      [clientId, workoutPlanId]
    );
    if (existing) return res.status(409).json({ error: 'This plan is already assigned to this client' });

    await db.query(
      'INSERT INTO workout_assignments (workout_plan_id, client_id) VALUES (?, ?)',
      [workoutPlanId, clientId]
    );
    res.status(201).json({ message: 'Workout plan assigned successfully' });
  } catch (err) {
    console.error('Assign workout plan error:', err);
    res.status(500).json({ error: 'Failed to assign workout plan' });
  }
}

async function assignMealPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId } = req.params;
    const { mealPlanId } = req.body;

    const [[client]] = await db.query('SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?', [clientId, coachId]);
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [[plan]] = await db.query('SELECT id FROM meal_plans WHERE id = ? AND coach_id = ?', [mealPlanId, coachId]);
    if (!plan) return res.status(404).json({ error: 'Meal plan not found' });

    const [[existing]] = await db.query(
      'SELECT id FROM meal_assignments WHERE client_id = ? AND meal_plan_id = ?',
      [clientId, mealPlanId]
    );
    if (existing) return res.status(409).json({ error: 'This plan is already assigned to this client' });

    await db.query(
      'INSERT INTO meal_assignments (meal_plan_id, client_id) VALUES (?, ?)',
      [mealPlanId, clientId]
    );
    res.status(201).json({ message: 'Meal plan assigned successfully' });
  } catch (err) {
    console.error('Assign meal plan error:', err);
    res.status(500).json({ error: 'Failed to assign meal plan' });
  }
}

async function unassignWorkoutPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { assignmentId } = req.params;

    const [result] = await db.query(`
      DELETE wa FROM workout_assignments wa
      JOIN workout_plans wp ON wp.id = wa.workout_plan_id
      WHERE wa.id = ? AND wp.coach_id = ?
    `, [assignmentId, coachId]);

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Assignment not found' });
    res.json({ message: 'Workout plan unassigned' });
  } catch (err) {
    console.error('Unassign workout plan error:', err);
    res.status(500).json({ error: 'Failed to unassign workout plan' });
  }
}

async function unassignMealPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { assignmentId } = req.params;

    const [result] = await db.query(`
      DELETE ma FROM meal_assignments ma
      JOIN meal_plans mp ON mp.id = ma.meal_plan_id
      WHERE ma.id = ? AND mp.coach_id = ?
    `, [assignmentId, coachId]);

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Assignment not found' });
    res.json({ message: 'Meal plan unassigned' });
  } catch (err) {
    console.error('Unassign meal plan error:', err);
    res.status(500).json({ error: 'Failed to unassign meal plan' });
  }
}

module.exports = {
  getClientAssignments,
  assignWorkoutPlan,
  assignMealPlan,
  unassignWorkoutPlan,
  unassignMealPlan,
};