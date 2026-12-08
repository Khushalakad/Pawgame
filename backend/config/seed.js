const bcrypt = require('bcryptjs');
const User = require('../models/User');
const GameTable = require('../models/GameTable');
const PlatformState = require('../models/PlatformState');
const { getAllGameConfigs } = require('../utils/slotEngine');

const INITIAL_TABLE_METRICS = {
  'TBL-01': { tableId: 'tbl-royale-main', activePlayers: 4, totalSpins: 341, totalWagered: 131700, totalPaid: 113500 },
  'TBL-02': { tableId: 'tbl-lucky-cat', activePlayers: 3, totalSpins: 128, totalWagered: 44800, totalPaid: 36900 },
  'TBL-03': { tableId: 'tbl-golden-dog', activePlayers: 2, totalSpins: 94, totalWagered: 32500, totalPaid: 26100 },
  'TBL-04': { tableId: 'tbl-royal-elephant', activePlayers: 2, totalSpins: 76, totalWagered: 29400, totalPaid: 23800 },
  'TBL-05': { tableId: 'tbl-cyber-wolf', activePlayers: 3, totalSpins: 112, totalWagered: 41200, totalPaid: 33400 }
};

async function seedInitialData() {
  // 1. Ensure singleton PlatformState exists
  const stateCount = await PlatformState.countDocuments({ key: 'global' });
  if (stateCount === 0) {
    await PlatformState.create({ key: 'global' });
  }

  // 2. Ensure all 35 GameTables exist (Animals, Birds, Mythic Gods, Hero Legends, Mecha Bots)
  const defaultTables = getAllGameConfigs().map((cfg, idx) => {
    const preset = INITIAL_TABLE_METRICS[cfg.tableCode] || {
      tableId: `tbl-${cfg.id}`,
      activePlayers: 1 + (idx % 3),
      totalSpins: 40 + idx * 3,
      totalWagered: 12000 + idx * 800,
      totalPaid: 8400 + idx * 550
    };
    return {
      tableId: preset.tableId,
      gameName: cfg.displayName,
      tableCode: cfg.tableCode,
      mode: cfg.mode || `${cfg.displayName} · 3x3 Reels`,
      minBet: 10,
      maxBet: 5000,
      activePlayers: preset.activePlayers,
      totalSpins: preset.totalSpins,
      totalWagered: preset.totalWagered,
      totalPaid: preset.totalPaid,
      status: 'Active'
    };
  });

  for (const tbl of defaultTables) {
    await GameTable.updateOne(
      { tableCode: tbl.tableCode },
      { $setOnInsert: tbl },
      { upsert: true }
    );
  }

  // 3. Ensure default demo players and admin exist
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const defaultUsers = [
      {
        gamerTag: 'CyberPaw99',
        phone: '9876543210',
        email: 'gamer@pawgame.com',
        passwordPlain: 'PawPass123!',
        avatar: '🐱',
        level: 42,
        xp: 8450,
        rank: 'Grandmaster Feline',
        role: 'Gamer',
        points: 245500,
        initialDeposit: 10000,
        totalSpun: 10000,
        totalWagered: 24800,
        totalWon: 21400,
        withdrawn: 0,
        spinsCount: 64,
        kycStatus: 'Verified',
        currentGame: '365 SLOTS Royale',
        lastActive: 'Online Now'
      },
      {
        gamerTag: 'NeonWolf',
        phone: '9876543211',
        email: 'wolf@pawgame.com',
        passwordPlain: 'WolfPass123!',
        avatar: '🐺',
        level: 28,
        xp: 5200,
        rank: 'Elite Striker',
        role: 'Gamer',
        points: 84200,
        initialDeposit: 20000,
        totalSpun: 26500,
        totalWagered: 26500,
        totalWon: 22900,
        withdrawn: 5000,
        spinsCount: 92,
        kycStatus: 'Verified',
        currentGame: '365 SLOTS Royale',
        lastActive: '2m ago'
      },
      {
        gamerTag: 'MechaFox',
        phone: '9876543212',
        email: 'fox@pawgame.com',
        passwordPlain: 'FoxPass123!',
        avatar: '🦊',
        level: 19,
        xp: 3100,
        rank: 'Cyber Scout',
        role: 'Gamer',
        points: 41800,
        initialDeposit: 15000,
        totalSpun: 12400,
        totalWagered: 12400,
        totalWon: 9800,
        withdrawn: 0,
        spinsCount: 47,
        kycStatus: 'Verified',
        currentGame: '365 SLOTS Royale',
        lastActive: '5m ago'
      },
      {
        gamerTag: 'SolarProwler',
        phone: '9876543213',
        email: 'solar@pawgame.com',
        passwordPlain: 'SolarPass123!',
        avatar: '🦁',
        level: 34,
        xp: 6100,
        rank: 'Gold VIP',
        role: 'Gamer',
        points: 112000,
        initialDeposit: 50000,
        totalSpun: 68000,
        totalWagered: 68000,
        totalWon: 59400,
        withdrawn: 10000,
        spinsCount: 138,
        kycStatus: 'Verified',
        currentGame: 'VIP High-Roller',
        lastActive: '8m ago'
      },
      {
        gamerTag: 'ViperCat',
        phone: '9876543214',
        email: 'viper@pawgame.com',
        passwordPlain: 'ViperPass123!',
        avatar: '🐯',
        level: 12,
        xp: 1800,
        rank: 'Challenger',
        role: 'Gamer',
        points: 19500,
        initialDeposit: 10000,
        totalSpun: 6200,
        totalWagered: 6200,
        totalWon: 4100,
        withdrawn: 0,
        spinsCount: 31,
        kycStatus: 'Pending',
        currentGame: 'Lobby',
        lastActive: '14m ago'
      },
      {
        gamerTag: 'AdminBoss',
        phone: '9999999999',
        email: 'admin@pawgame.com',
        passwordPlain: 'AdminPass123!',
        avatar: '👑',
        level: 99,
        xp: 99999,
        rank: 'Platform Owner',
        role: 'Admin',
        points: 0,
        initialDeposit: 0,
        totalSpun: 0,
        totalWagered: 0,
        totalWon: 0,
        withdrawn: 0,
        spinsCount: 0,
        kycStatus: 'Verified',
        currentGame: 'Admin Panel',
        lastActive: 'Online Now'
      }
    ];

    for (const u of defaultUsers) {
      const passwordHash = await bcrypt.hash(u.passwordPlain, 10);
      await User.create({ ...u, passwordHash });
    }
    console.log('[Pawgame DB] Seeded default players, AdminBoss, game tables, and platform state.');
  } else {
    // Backfill default phone numbers on pre-existing seeded accounts if missing
    const phoneMap = {
      'gamer@pawgame.com': '9876543210',
      'wolf@pawgame.com': '9876543211',
      'fox@pawgame.com': '9876543212',
      'solar@pawgame.com': '9876543213',
      'viper@pawgame.com': '9876543214',
      'admin@pawgame.com': '9999999999'
    };
    for (const [email, phone] of Object.entries(phoneMap)) {
      await User.updateOne(
        { email, $or: [{ phone: { $exists: false } }, { phone: '' }, { phone: null }] },
        { $set: { phone } }
      );
    }
  }
}

module.exports = { seedInitialData };
