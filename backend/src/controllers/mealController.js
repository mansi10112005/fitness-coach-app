const db = require('../config/db');

async function getMyMealPlans(req, res) {
  console.log('>>> getMyMealPlans called, coachId:', req.user?.id);
  try {
    const coachId = req.user.id;
    const [plans] = await db.query(
      'SELECT * FROM meal_plans WHERE coach_id = ? ORDER BY created_at DESC',
      [coachId]
    );
    res.json(plans);
  } catch (err) {
    console.error('Get meal plans error:', err);
    res.status(500).json({ error: 'Failed to fetch meal plans' });
  }
}

async function getMealPlanDetail(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;
    const [[plan]] = await db.query('SELECT * FROM meal_plans WHERE id = ? AND coach_id = ?', [id, coachId]);
    if (!plan) return res.status(404).json({ error: 'Plan not found' });
    const [meals] = await db.query('SELECT * FROM meals WHERE meal_plan_id = ? ORDER BY id ASC', [id]);
    res.json({ ...plan, meals });
  } catch (err) {
    console.error('Get meal plan detail error:', err);
    res.status(500).json({ error: 'Failed to fetch plan detail' });
  }
}

async function createMealPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { title, category } = req.body;
    if (!title || !category) return res.status(400).json({ error: 'Title and category are required' });
    const [result] = await db.query(
      'INSERT INTO meal_plans (coach_id, title, category) VALUES (?, ?, ?)',
      [coachId, title, category]
    );
    res.status(201).json({ id: result.insertId, title, category });
  } catch (err) {
    console.error('Create meal plan error:', err);
    res.status(500).json({ error: 'Failed to create meal plan' });
  }
}

async function deleteMealPlan(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM meal_plans WHERE id = ? AND coach_id = ?', [id, coachId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Plan not found' });
    res.json({ message: 'Plan deleted successfully' });
  } catch (err) {
    console.error('Delete meal plan error:', err);
    res.status(500).json({ error: 'Failed to delete plan' });
  }
}

async function addMeal(req, res) {
  try {
    const coachId = req.user.id;
    const { id: planId } = req.params;
    const [[plan]] = await db.query('SELECT id FROM meal_plans WHERE id = ? AND coach_id = ?', [planId, coachId]);
    if (!plan) return res.status(404).json({ error: 'Plan not found' });
    const { name, calories, protein_g, carbs_g, fat_g, ingredients, recipe, meal_timing } = req.body;
    if (!name) return res.status(400).json({ error: 'Meal name is required' });
    const [result] = await db.query(
      `INSERT INTO meals (meal_plan_id, name, calories, protein_g, carbs_g, fat_g, ingredients, recipe, meal_timing)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [planId, name, calories || null, protein_g || null, carbs_g || null, fat_g || null, ingredients || '', recipe || '', meal_timing || 'breakfast']
    );
    res.status(201).json({ id: result.insertId, name, calories, protein_g, carbs_g, fat_g, ingredients, recipe, meal_timing });
  } catch (err) {
    console.error('Add meal error:', err);
    res.status(500).json({ error: 'Failed to add meal' });
  }
}

async function deleteMeal(req, res) {
  try {
    const coachId = req.user.id;
    const { mealId } = req.params;
    const [result] = await db.query(
      `DELETE m FROM meals m JOIN meal_plans mp ON mp.id = m.meal_plan_id WHERE m.id = ? AND mp.coach_id = ?`,
      [mealId, coachId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Meal not found' });
    res.json({ message: 'Meal removed successfully' });
  } catch (err) {
    console.error('Delete meal error:', err);
    res.status(500).json({ error: 'Failed to remove meal' });
  }
}

module.exports = { getMyMealPlans, getMealPlanDetail, createMealPlan, deleteMealPlan, addMeal, deleteMeal };