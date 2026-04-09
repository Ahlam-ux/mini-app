 const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'mysql_container',
  user: 'root',
  password: 'root1234',
  database: 'mydb'
});

db.connect((err) => {
  if (err) console.log('DB error:', err);
  else console.log('MySQL connecté ✅');
});

app.get('/api/message', (req, res) => {
  res.json({ message: 'Salam men Backend 👋', status: 'ok' });
});

app.get('/api/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log('Backend khdam f port 5000');
});