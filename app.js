const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

const DB_HOST = process.env.DB_HOST || 'mysql_db';
const DB_PORT = process.env.DB_PORT || 3306;
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || '12345';
const DB_NAME = process.env.DB_NAME || 'miappdb';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', async (req, res) => {
  let conn;
  try {
    conn = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASS,
      database: DB_NAME,
    });

    const [rows] = await conn.execute('SELECT NOW() AS fecha');
    await conn.end();

    res.json({
      mensaje: '¡Hola desde Express conectado a MySQL!',
      fecha: rows[0].fecha
    });
  } catch (err) {
    if (conn && conn.end) await conn.end().catch(()=>{});
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
