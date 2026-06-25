const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

const db = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'registro_usuarios',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.getConnection((err, connection) => {
  if (err) {
    console.error('ERROR DE CONEXIÓN A MySQL:', err.message);
    console.error('Código:', err.code);
  } else {
    console.log('CONECTADO A MySQL correctamente');
    connection.release();
  }
});

app.post('/guardar', (req, res) => {
  const { usuario, correo, password } = req.body;

  if (!usuario || !correo || !password) {
    return res.json({ success: false, message: 'Faltan datos en el formulario.' });
  }

  // Inserta en la tabla `usuarios` sin manejar ninguna columna de fecha.
  const sql = 'INSERT INTO usuarios (usuario, correo, contrasena) VALUES (?, ?, ?)';
  db.query(sql, [usuario, correo, password], (err, result) => {
    if (err) {
      console.error('ERROR AL GUARDAR EN BD:', err.message);
      console.error('Código:', err.code);
      return res.json({ success: false, message: 'Error al guardar en la base de datos.' });
    }

    const id = result.insertId;
    db.query('SELECT id, usuario, correo FROM usuarios WHERE id = ?', [id], (err2, rows) => {
      if (err2) {
        console.error('ERROR AL LEER:', err2.message);
        return res.json({ success: true, id });
      }
      res.json({ success: true, data: rows[0] });
    });
  });
});

app.get('/ultimo', (req, res) => {
  const sql = 'SELECT id, usuario, correo FROM usuarios ORDER BY id DESC LIMIT 1';
  db.query(sql, (err, rows) => {
    if (err) {
      console.error('ERROR AL LEER:', err.message);
      console.error('Código:', err.code);
      return res.json({ success: false, message: 'Error al leer la base de datos.' });
    }

    if (rows.length === 0) {
      return res.json({ success: false, message: 'No hay registros guardados.' });
    }

    res.json({ success: true, data: rows[0] });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
