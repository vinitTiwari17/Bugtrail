const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

const ErrorReport = mongoose.model('ErrorReport', {
  message: String,
  file: String,
  line: Number,
  stack: String,
  time: Date,
  breadcrumbs: [String]
});

app.post('/errors', async (req, res) => {
  await ErrorReport.create(req.body);
  res.sendStatus(201);
});

app.get('/errors', async (req, res) => {
  const errors = await ErrorReport.find().sort({ time: -1 });
  res.json(errors);
});

app.get('/issues', async (req, res) => {
  const issues = await ErrorReport.aggregate([
    { $sort: { time: -1 } },
    {
      $group: {
        _id: { message: '$message', file: '$file', line: '$line' },
        count: { $sum: 1 },
        lastSeen: { $max: '$time' },
        breadcrumbs: { $first: '$breadcrumbs' }
      }
    },
    { $sort: { lastSeen: -1 } }
  ]);
  res.json(issues);
});

mongoose.connect(process.env.MONGO_URL).then(() => {
  app.listen(5000, () => console.log('Database connected, server on port 5000'));
});