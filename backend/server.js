
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/message', (req, res) => {
  res.json({ message: 'Salam men Backend 👋', status: 'ok' });
});

app.listen(5000, () => {
  console.log('Backend khdam f port 5000');
});
