require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const tasksRouter = require('./routes/tasks');
const dailyRouter = require('./routes/daily');

const app = express();
const corsOrigin = process.env.CORS_ORIGIN || process.env.CLIENT_URL;
app.use(cors(corsOrigin ? { origin: corsOrigin } : {}));
app.use(express.json());

app.use('/api/tasks', tasksRouter);
app.use('/api/daily', dailyRouter);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
  })
  .catch((err) => console.error('MongoDB connect failed:', err));
