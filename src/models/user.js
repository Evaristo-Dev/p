const pool = require('../config/db');

async function findByEmail(email) {
  const [rows] = await pool.query('SELECT id, name, email, password FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function createUser({ name, email, password }) {
  const [result] = await pool.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, password, 'admin']);
  return { id: result.insertId, name, email };
}

module.exports = { findByEmail, createUser };
