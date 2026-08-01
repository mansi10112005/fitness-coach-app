const db = require('../config/db');

async function getMyAppointments(req, res) {
  try {
    const coachId = req.user.id;
    const [appointments] = await db.query(`
      SELECT a.id, a.appointment_date, a.status, a.notes,
             u.id as client_id, u.name as client_name
      FROM appointments a
      JOIN users u ON u.id = a.client_id
      WHERE a.coach_id = ?
      ORDER BY a.appointment_date ASC
    `, [coachId]);
    res.json(appointments);
  } catch (err) {
    console.error('Get appointments error:', err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
}

async function createAppointment(req, res) {
  try {
    const coachId = req.user.id;
    const { clientId, appointmentDate, notes } = req.body;

    if (!clientId || !appointmentDate) {
      return res.status(400).json({ error: 'Client and date/time are required' });
    }

    const [[client]] = await db.query(
      'SELECT id FROM client_profiles WHERE user_id = ? AND coach_id = ?',
      [clientId, coachId]
    );
    if (!client) return res.status(404).json({ error: 'Client not assigned to you' });

    const [result] = await db.query(
      'INSERT INTO appointments (client_id, coach_id, appointment_date, notes, status) VALUES (?, ?, ?, ?, ?)',
      [clientId, coachId, appointmentDate, notes || '', 'pending']
    );
    res.status(201).json({ id: result.insertId, message: 'Appointment scheduled' });
  } catch (err) {
    console.error('Create appointment error:', err);
    res.status(500).json({ error: 'Failed to schedule appointment' });
  }
}

async function updateAppointmentStatus(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const [result] = await db.query(
      'UPDATE appointments SET status = ? WHERE id = ? AND coach_id = ?',
      [status, id, coachId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Status updated' });
  } catch (err) {
    console.error('Update appointment status error:', err);
    res.status(500).json({ error: 'Failed to update status' });
  }
}

async function deleteAppointment(req, res) {
  try {
    const coachId = req.user.id;
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM appointments WHERE id = ? AND coach_id = ?', [id, coachId]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    console.error('Delete appointment error:', err);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
}

async function getMyAppointmentsAsClient(req, res) {
  try {
    const clientId = req.user.id;
    const [appointments] = await db.query(`
      SELECT a.id, a.appointment_date, a.status, a.notes,
             u.name as coach_name
      FROM appointments a
      JOIN users u ON u.id = a.coach_id
      WHERE a.client_id = ?
      ORDER BY a.appointment_date ASC
    `, [clientId]);
    res.json(appointments);
  } catch (err) {
    console.error('Get client appointments error:', err);
    res.status(500).json({ error: 'Failed to fetch appointments' });
  }
}

async function bookAppointment(req, res) {
  try {
    const clientId = req.user.id;
    const { appointmentDate, notes } = req.body;

    if (!appointmentDate) return res.status(400).json({ error: 'Date and time are required' });

    // A client can only book with their own assigned coach — look it up, don't trust the frontend to send it
    const [[profile]] = await db.query('SELECT coach_id FROM client_profiles WHERE user_id = ?', [clientId]);
    if (!profile?.coach_id) {
      return res.status(400).json({ error: 'You do not have an assigned coach yet' });
    }

    const [result] = await db.query(
      'INSERT INTO appointments (client_id, coach_id, appointment_date, notes, status) VALUES (?, ?, ?, ?, ?)',
      [clientId, profile.coach_id, appointmentDate, notes || '', 'pending']
    );
    res.status(201).json({ id: result.insertId, message: 'Appointment requested' });
  } catch (err) {
    console.error('Book appointment error:', err);
    res.status(500).json({ error: 'Failed to book appointment' });
  }
}

async function cancelMyAppointment(req, res) {
  try {
    const clientId = req.user.id;
    const { id } = req.params;

    const [result] = await db.query(
      "UPDATE appointments SET status = 'cancelled' WHERE id = ? AND client_id = ?",
      [id, clientId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment cancelled' });
  } catch (err) {
    console.error('Cancel appointment error:', err);
    res.status(500).json({ error: 'Failed to cancel appointment' });
  }
}

module.exports = {
  getMyAppointments, createAppointment, updateAppointmentStatus, deleteAppointment,
  getMyAppointmentsAsClient, bookAppointment, cancelMyAppointment,
};

