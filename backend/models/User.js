const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    gamerTag: { type: String, required: true, trim: true },
    phone: { type: String, unique: true, sparse: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String, default: '🐱' },
    level: { type: Number, default: 1 },
    xp: { type: Number, default: 100 },
    rank: { type: String, default: 'Player' },
    role: { type: String, enum: ['Gamer', 'Admin'], default: 'Gamer' },
    status: { type: String, enum: ['Active', 'Blocked'], default: 'Active' },
    dob: { type: String, default: '2000-01-01' },
    country: { type: String, default: 'International' },
    kycStatus: { type: String, enum: ['Verified', 'Pending'], default: 'Verified' },
    verifiedAt: { type: String, default: () => new Date().toISOString().split('T')[0] },

    // Wallet & Wagering Turnover (Requirements 11, 14, 15)
    points: { type: Number, default: 10000, min: 0 },
    initialDeposit: { type: Number, default: 10000, min: 0 },
    totalSpun: { type: Number, default: 0, min: 0 },
    totalWagered: { type: Number, default: 0, min: 0 },
    totalWon: { type: Number, default: 0, min: 0 },
    withdrawn: { type: Number, default: 0, min: 0 },
    spinsCount: { type: Number, default: 0, min: 0 },
    biggestWin: { type: Number, default: 0, min: 0 },
    hitsCount: { type: Number, default: 0, min: 0 },

    currentGame: { type: String, default: 'Lobby' },
    lastActive: { type: String, default: 'Online Now' }
  },
  { timestamps: true }
);

userSchema.methods.toSafeObject = function () {
  return {
    id: this._id.toString(),
    gamerTag: this.gamerTag,
    phone: this.phone || '',
    email: this.email,
    avatar: this.avatar,
    level: this.level,
    xp: this.xp,
    rank: this.rank,
    role: this.role,
    status: this.status,
    dob: this.dob,
    country: this.country,
    kycStatus: this.kycStatus,
    verifiedAt: this.verifiedAt,
    points: this.points,
    initialDeposit: this.initialDeposit,
    totalSpun: this.totalSpun,
    totalWagered: this.totalWagered,
    totalWon: this.totalWon,
    withdrawn: this.withdrawn,
    spinsCount: this.spinsCount,
    biggestWin: this.biggestWin,
    hitsCount: this.hitsCount,
    currentGame: this.currentGame,
    lastActive: this.lastActive
  };
};

module.exports = mongoose.model('User', userSchema);
