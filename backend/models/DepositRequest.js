const mongoose = require('mongoose');

const depositRequestSchema = new mongoose.Schema(
  {
    requestId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gamerTag: { type: String, required: true },
    phone: { type: String, default: '' },
    amount: { type: Number, required: true, min: 1 },
    creditedAmount: { type: Number, default: 0 },
    paymentMethod: { type: String, default: 'QR_UPI' },
    transactionRef: { type: String, default: '' },
    status: {
      type: String,
      enum: ['PENDING_ADMIN_CREDIT', 'CREDITED', 'REJECTED'],
      default: 'PENDING_ADMIN_CREDIT'
    },
    requestedAt: { type: String, default: () => new Date().toLocaleTimeString() },
    reviewedAt: { type: String, default: null },
    adminNote: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('DepositRequest', depositRequestSchema);
