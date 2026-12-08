const mongoose = require('mongoose');

const spinHistorySchema = new mongoose.Schema(
  {
    spinId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    playerName: { type: String, required: true },
    gameName: { type: String, default: '365 SLOTS Royale' },
    tableCode: { type: String, default: 'TBL-01' },
    bet: { type: Number, required: true, min: 0 },
    win: { type: Number, required: true, min: 0 },
    multiplier: { type: Number, default: 1 },
    stops: { type: [Number], default: [] },
    line: { type: [String], default: [] },
    balanceAfter: { type: Number, required: true },
    winPattern: { type: String, default: 'No Win' },
    isFreeSpin: { type: Boolean, default: false },
    timestamp: { type: String, default: () => new Date().toLocaleTimeString() }
  },
  { timestamps: true }
);

module.exports = mongoose.model('SpinHistory', spinHistorySchema);
