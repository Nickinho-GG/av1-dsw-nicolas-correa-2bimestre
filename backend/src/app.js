const express = require('express');
const cors = require('cors');
const snackRoutes = require('./routes/snackRoutes');
const prisma = require('./config/prisma');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Xadrez Nicola esta online' });
});

app.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      api: 'online',
      database: 'connected',
    });
  } catch (error) {
    res.status(500).json({
      api: 'online',
      database: 'disconnected',
      details: error.message,
    });
  }
});

app.use('/snacks', snackRoutes);

module.exports = app;
