const mongoose = require('mongoose');

const gameTableSchema = new mongoose.Schema(
  {
    tableId: { type: String, required: true, unique: true },
    gameName: { type: String, required: true },
    tableCode: { type: String, required: true, unique: true },
    mode: { type: String, default: '3x3 Reels · Free Spins' },
    minBet: { type: Number, default: 10 },
    maxBet: { type: Number, default: 5000 },
    activePlayers: { type: Number, default: 0 },
    totalSpins: { type: Number, default: 0 },
    totalWagered: { type: Number, default: 0 },
    totalPaid: { type: Number, default: 0 },
    status: { type: String, enum: ['Active', 'Paused'], default: 'Active' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('GameTable', gameTableSchema);
