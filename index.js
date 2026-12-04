const express = require('express');
const mysql = require('mysql2');
const rateLimit = require('express-rate-limit');
const app = express();
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
const db = mysql.createConnection({ host: 'localhost' });

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola, mundo seguro' });
});

app.get('/usuario/:id', (req, res) => {
  // SEGURO: validar el dato y usar consulta parametrizada
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const query = "SELECT * FROM usuarios WHERE id = ?";
  db.query(query, [userId], () => {});
  res.json({ query, params: [userId] });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
