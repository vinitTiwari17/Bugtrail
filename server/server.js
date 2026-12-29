const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { rateLimit } = require('express-rate-limit');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' })); // reject very large data

// At most 60 error reports per minute from one address
const reportLimit = rateLimit({ windowMs: 60 * 1000, limit: 60 });

const ErrorReport = mongoose.model('ErrorReport', {
  message: { type: String, required: true, maxlength: 500 },
  file: String,
  line: Number,
  stack: { type: String, maxlength: 5000 },
  time: Date,
  breadcrumbs: [String]
});

app.post('/errors', reportLimit, async (req, res) => {
  try {
    await ErrorReport.create(req.body);
    res.sendStatus(201);
  } catch {
    res.sendStatus(400); // bad data
  }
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
  const port = process.env.PORT || 5000; // Render gives its own port
  app.listen(port, () => console.log('Database connected, server on port ' + port));
});