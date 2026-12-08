const mongoose = require('mongoose');

const withdrawalRequestSchema = new mongoose.Schema(
  {
    requestId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gamerTag: { type: String, required: true },
    amount: { type: Number, required: true, min: 1 },
    initialDeposit: { type: Number, required: true },
    totalSpun: { type: Number, required: true },
    status: {
      type: String,
      enum: ['PENDING_OWNER_APPROVAL', 'APPROVED', 'REJECTED'],
      default: 'PENDING_OWNER_APPROVAL'
    },
    requestedAt: { type: String, default: () => new Date().toLocaleTimeString() },
    reviewedAt: { type: String, default: null },
    ownerNote: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('WithdrawalRequest', withdrawalRequestSchema);
