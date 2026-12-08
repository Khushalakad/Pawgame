const mongoose = require('mongoose');

const otpCodeSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, trim: true, index: true },
    purpose: { type: String, enum: ['login', 'signup'], default: 'login', index: true },
    codeHash: { type: String, required: true },
    attempts: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: { expires: 0 } }
  },
  { timestamps: true }
);

otpCodeSchema.index({ phone: 1, purpose: 1 });

module.exports = mongoose.model('OtpCode', otpCodeSchema);
