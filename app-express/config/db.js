// Conexión a MySQL (XAMPP) con mysql2 (Turno 2 · Juan)
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PUERTO || 3306),
  user: process.env.DB_USUARIO || 'root',
  password: process.env.DB_CLAVE || '',
  database: process.env.DB_NOMBRE || 'visus_trip',
  waitForConnections: true,
  connectionLimit: 5,
  dateStrings: true, // las fechas llegan como texto AAAA-MM-DD
});

module.exports = pool;
