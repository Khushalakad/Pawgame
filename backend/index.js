const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const { connectDB } = require('./config/db');
const { seedInitialData } = require('./config/seed');
const authRoutes = require('./routes/auth');
const walletRoutes = require('./routes/wallet');
const gameRoutes = require('./routes/game');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '5mb' }));

// Health Check (includes MongoDB connection status)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
    service: 'Pawgame 365 SLOTS Backend Service'
  });
});

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/game', gameRoutes);
app.use('/api/admin', adminRoutes);

// Legacy games listing endpoint
app.get('/api/games', (req, res) => {
  res.json({
    success: true,
    games: [
      {
        id: 'pinata-wins',
        title: '365 SLOTS Royale',
        mode: '3x3 Reels · Free Spins'
      }
    ]
  });
});

async function startServer() {
  try {
    await connectDB();
    await seedInitialData();
  } catch (err) {
    console.warn('[Pawgame API] Running without active MongoDB connection:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`[Pawgame API] Server running on http://localhost:${PORT}`);
  });
}

startServer();
