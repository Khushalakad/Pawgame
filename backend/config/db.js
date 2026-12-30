const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pawgame';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    isConnected = true;
    console.log(`[Pawgame DB] Connected to MongoDB (db: ${mongoose.connection.name})`);
    return mongoose.connection;
  } catch (err) {
    isConnected = false;
    console.error('[Pawgame DB] MongoDB connection failed:', err.message);
    throw err;
  }
}

module.exports = { connectDB };
