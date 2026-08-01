const db = require('../config/db');

async function getMyWorkoutPlans(req, res) {
  try {
    const coachId = req.user.id;
    const [plans] = await db.query(
      'SELECT * FROM workout_plans WHERE coach_id = ? ORDER BY created_at DESC',
      [coachId]
    );
    res.json(plans);
  } catch (err) {
    console.error('Get workout plans error:', err.message);
    res.status(500).json({ error: 'Failed to fetch workout plans' });
  }
}

async function getWorkoutPlanDetail(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;

    const [[plan]] = await db.query(
      'SELECT * FROM workout_plans WHERE id = ? AND coach_id = ?',
      [id, coachId]
    );
    if (!plan) return res.status(404).json({ error: 'Plan not found' });

    const [exercises] = await db.query(
      'SELECT * FROM exercises WHERE workout_plan_id = ? ORDER BY id ASC',
      [id]
    );

    res.json({ ...plan, exercises });
  } catch (err) {
    console.error('Get workout plan detail error:', err.message);
    res.status(500).json({ error: 'Failed to fetch plan detail' });
  }
}

async function createWorkoutPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { title, category, description } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: 'Title and category are required' });
    }

    const [result] = await db.query(
      'INSERT INTO workout_plans (coach_id, title, category, description) VALUES (?, ?, ?, ?)',
      [coachId, title, category, description || '']
    );
    res.status(201).json({ id: result.insertId, title, category, description });
  } catch (err) {
    console.error('Create workout plan error:', err.message);
    res.status(500).json({ error: 'Failed to create workout plan' });
  }
}

async function deleteWorkoutPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;
    const [result] = await db.query(
      'DELETE FROM workout_plans WHERE id = ? AND coach_id = ?',
      [id, coachId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Plan not found' });
    res.json({ message: 'Plan deleted successfully' });
  } catch (err) {
    console.error('Delete workout plan error:', err.message);
    res.status(500).json({ error: 'Failed to delete plan' });
  }
}

// ── Exercises ──────────────────────────────

async function addExercise(req, res) {
  try {
    const coachId = req.user.id;
    const { id: planId } = req.params;

    const [[plan]] = await db.query(
      'SELECT id FROM workout_plans WHERE id = ? AND coach_id = ?',
      [planId, coachId]
    );
    if (!plan) return res.status(404).json({ error: 'Plan not found' });

    const { name, sets, reps, rest_seconds, calories_burned, equipment, difficulty, instructions } = req.body;

    if (!name) return res.status(400).json({ error: 'Exercise name is required' });

    const [result] = await db.query(
      `INSERT INTO exercises 
        (workout_plan_id, name, sets, reps, rest_seconds, calories_burned, equipment, difficulty, instructions)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [planId, name, sets || null, reps || null, rest_seconds || null, calories_burned || null, equipment || '', difficulty || 'beginner', instructions || '']
    );

    res.status(201).json({ id: result.insertId, name, sets, reps, rest_seconds, calories_burned, equipment, difficulty, instructions });
  } catch (err) {
    console.error('Add exercise error:', err.message);
    res.status(500).json({ error: 'Failed to add exercise' });
  }
}

async function deleteExercise(req, res) {
  try {
    const coachId = req.user.id;
    const { exerciseId } = req.params;

    const [result] = await db.query(
      `DELETE e FROM exercises e
       JOIN workout_plans wp ON wp.id = e.workout_plan_id
       WHERE e.id = ? AND wp.coach_id = ?`,
      [exerciseId, coachId]
    );

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Exercise not found' });
    res.json({ message: 'Exercise removed successfully' });
  } catch (err) {
    console.error('Delete exercise error:', err.message);
    res.status(500).json({ error: 'Failed to delete exercise' });
  }
}

module.exports = {
  getMyWorkoutPlans,
  getWorkoutPlanDetail,
  createWorkoutPlan,
  deleteWorkoutPlan,
  addExercise,
  deleteExercise,
};