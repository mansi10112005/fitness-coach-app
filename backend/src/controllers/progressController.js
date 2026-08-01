const db = require('../config/db');

async function getMyProgress(req, res) {
  try {
    const clientId = req.user.id;
    const [entries] = await db.query(
      'SELECT * FROM progress WHERE client_id = ? ORDER BY logged_date ASC',
      [clientId]
    );
    res.json(entries);
  } catch (err) {
    console.error('Get progress error:', err);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
}

async function logProgress(req, res) {
  try {
    const clientId = req.user.id;
    const {
      weight_kg, body_fat_percent, muscle_mass_kg,
      waist_cm, chest_cm, arms_cm, legs_cm,
      water_intake_ml, calories_consumed,
    } = req.body;

    // Calculate BMI automatically if we have both weight and the client's stored height
    const [[profile]] = await db.query('SELECT height_cm FROM client_profiles WHERE user_id = ?', [clientId]);
    let bmi = null;
    if (weight_kg && profile?.height_cm) {
      const heightM = profile.height_cm / 100;
      bmi = (weight_kg / (heightM * heightM)).toFixed(1);
    }

    // Check if there's already an entry for today — update it instead of creating a duplicate
    const [[existing]] = await db.query(
      'SELECT id FROM progress WHERE client_id = ? AND logged_date = CURDATE()',
      [clientId]
    );

    if (existing) {
      await db.query(
        `UPDATE progress SET 
          weight_kg = ?, bmi = ?, body_fat_percent = ?, muscle_mass_kg = ?,
          waist_cm = ?, chest_cm = ?, arms_cm = ?, legs_cm = ?,
          water_intake_ml = ?, calories_consumed = ?
         WHERE id = ?`,
        [weight_kg || null, bmi, body_fat_percent || null, muscle_mass_kg || null,
         waist_cm || null, chest_cm || null, arms_cm || null, legs_cm || null,
         water_intake_ml || null, calories_consumed || null, existing.id]
      );
    } else {
      await db.query(
        `INSERT INTO progress 
          (client_id, weight_kg, bmi, body_fat_percent, muscle_mass_kg, waist_cm, chest_cm, arms_cm, legs_cm, water_intake_ml, calories_consumed)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [clientId, weight_kg || null, bmi, body_fat_percent || null, muscle_mass_kg || null,
         waist_cm || null, chest_cm || null, arms_cm || null, legs_cm || null,
         water_intake_ml || null, calories_consumed || null]
      );
    }

    // Also keep client_profiles.current_weight_kg in sync, since other pages (coach's client detail) read from there
    if (weight_kg) {
      await db.query('UPDATE client_profiles SET current_weight_kg = ? WHERE user_id = ?', [weight_kg, clientId]);
    }

    res.json({ message: 'Progress logged successfully' });
  } catch (err) {
    console.error('Log progress error:', err);
    res.status(500).json({ error: 'Failed to log progress' });
  }
}

module.exports = { getMyProgress, logProgress };