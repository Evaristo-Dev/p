require('dotenv').config();
const pool = require('../src/config/db');
const bcrypt = require('bcryptjs');

async function ensure() {
  const createTableSQL = `
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  await pool.query(createTableSQL);

  const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', ['admin@exemplo.com']);
  if (rows.length === 0) {
    const hashed = await bcrypt.hash('senha123', 10);
    await pool.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', ['Admin', 'admin@exemplo.com', hashed, 'admin']);
    console.log('Admin criado: admin@exemplo.com / senha123');
  } else {
    console.log('Admin já existente.');
  }
  process.exit(0);
}

ensure().catch(err => { console.error(err); process.exit(1); });
