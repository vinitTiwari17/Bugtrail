const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/errors', (req, res) => {
  console.log('Received:', req.body);
  res.sendStatus(201);
});

app.listen(5000, () => console.log('Server running on port 5000'));