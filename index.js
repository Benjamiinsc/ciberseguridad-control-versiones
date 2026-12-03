const express = require('express');
const mysql = require('mysql2');
const app = express();
const db = mysql.createConnection({ host: 'localhost' });

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola, mundo seguro' });
});

app.get('/usuario/:id', (req, res) => {
  // VULNERABILIDAD INTENCIONAL: SQL Injection
  const query = "SELECT * FROM usuarios WHERE id = " + req.params.id;
  db.query(query, () => {});
  res.json({ query });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
