const mongoose = require('mongoose');

const platformStateSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'global', unique: true },
    ownerVault: {
      balance: { type: Number, default: 50000 },
      totalCutEarned: { type: Number, default: 50000 },
      cutRate: { type: Number, default: 0.30 }
    },
    revolvingPool: {
      balance: { type: Number, default: 200000 },
      activePlayersCount: { type: Number, default: 5 },
      totalWinsDistributed: { type: Number, default: 15000 }
    },
    freeSpinsQuantity: { type: Number, default: 15, min: 1, max: 100 },
    dailySchedule: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        Sunday: { dayIndex: 0, baseRtp: 90.0, description: 'Sunday Super Spin', volatilityFactor: 1.05 },
        Monday: { dayIndex: 1, baseRtp: 78.0, description: 'Monday Conservative', volatilityFactor: 0.95 },
        Tuesday: { dayIndex: 2, baseRtp: 82.0, description: 'Tuesday Steady', volatilityFactor: 1.0 },
        Wednesday: { dayIndex: 3, baseRtp: 85.0, description: 'Wednesday Prime', volatilityFactor: 1.0 },
        Thursday: { dayIndex: 4, baseRtp: 88.0, description: 'Thursday Boost', volatilityFactor: 1.02 },
        Friday: { dayIndex: 5, baseRtp: 92.0, description: 'Friday Fiesta', volatilityFactor: 1.08 },
        Saturday: { dayIndex: 6, baseRtp: 95.0, description: 'Mega Saturday Jackpot', volatilityFactor: 1.12 }
      }
    },
    dailyFeasibilityOverride: {
      day: { type: String, default: null },
      effectiveRtp: { type: Number, default: null }
    },
    adminMetrics: {
      totalBets: { type: Number, default: 100 },
      totalWins: { type: Number, default: 15000 },
      spinsCount: { type: Number, default: 1 },
      ggr: { type: Number, default: -14900 },
      actualRtp: { type: Number, default: 150.0 },
      bankroll: { type: Number, default: 5500000 }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('PlatformState', platformStateSchema);
