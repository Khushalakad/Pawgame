const mongoose = require('mongoose');

const ledgerTransactionSchema = new mongoose.Schema(
  {
    txId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    playerName: { type: String, required: true },
    type: {
      type: String,
      enum: ['DEPOSIT', 'BET_DEBIT', 'WIN_CREDIT', 'WITHDRAW', 'ADMIN_CREDIT', 'ADMIN_DEBIT'],
      required: true
    },
    amount: { type: Number, required: true, min: 0 },
    balanceAfter: { type: Number, required: true },
    ref: { type: String, default: '' },
    timestamp: { type: String, default: () => new Date().toLocaleTimeString() }
  },
  { timestamps: true }
);

module.exports = mongoose.model('LedgerTransaction', ledgerTransactionSchema);
