const db = require('../config/db');

async function findUserByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function createUser({ name, email, hashedPassword, role }) {
  const [result] = await db.query(
    'INSERT INTO users (name, email, password, role, is_approved) VALUES (?, ?, ?, ?, ?)',
    [name, email, hashedPassword, role, role === 'coach' ? false : true]
  );
  return result.insertId;
}

module.exports = { findUserByEmail, createUser };