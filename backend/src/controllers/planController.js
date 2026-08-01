const db = require('../config/db');

async function getAllPlans(req, res) {
  try {
    const [plans] = await db.query('SELECT * FROM memberships ORDER BY price ASC');
    res.json(plans);
  } catch (err) {
    console.error('Get plans error:', err.message);
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
}

async function createPlan(req, res) {
  try {
    const { name, price, duration_days, features } = req.body;

    if (!name || !price || !duration_days) {
      return res.status(400).json({ error: 'Name, price, and duration are required' });
    }

    const [result] = await db.query(
      'INSERT INTO memberships (name, price, duration_days, features) VALUES (?, ?, ?, ?)',
      [name, price, duration_days, features || '']
    );
    res.status(201).json({ id: result.insertId, name, price, duration_days, features });
  } catch (err) {
    console.error('Create plan error:', err.message);
    res.status(500).json({ error: 'Failed to create plan' });
  }
}

async function updatePlan(req, res) {
  try {
    const { id } = req.params;
    const { name, price, duration_days, features } = req.body;

    const [result] = await db.query(
      'UPDATE memberships SET name = ?, price = ?, duration_days = ?, features = ? WHERE id = ?',
      [name, price, duration_days, features || '', id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    res.json({ message: 'Plan updated successfully' });
  } catch (err) {
    console.error('Update plan error:', err.message);
    res.status(500).json({ error: 'Failed to update plan' });
  }
}

async function deletePlan(req, res) {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM memberships WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    res.json({ message: 'Plan deleted successfully' });
  } catch (err) {
    // ER_ROW_IS_REFERENCED_2 means a payment still references this plan
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ error: 'Cannot delete: this plan has existing payments' });
    }
    console.error('Delete plan error:', err.message);
    res.status(500).json({ error: 'Failed to delete plan' });
  }
}

module.exports = { getAllPlans, createPlan, updatePlan, deletePlan };