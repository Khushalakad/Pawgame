const crypto = require('crypto');

function buildReelStrips([s1, s2, s3, s4, s5]) {
  return [
    ['A', s2, s5, s1, s4, s3, 'K', 'SCATTER', 'A', s5, s2, 'WILD', 'Q', s1, s4, 'A', s3, 'K', s5, s2, 'Q', s1, 'A', s3],
    [s1, s4, 'A', s2, s3, 'Q', s5, 'K', s1, 'WILD', s4, 'A', s2, 'SCATTER', s3, s5, 'Q', s1, 'A', s4, s2, 'K', s3, s5],
    ['K', s3, s1, s2, s4, 'A', s5, 'WILD', 'Q', s3, s1, 'SCATTER', s2, 'A', s4, 'K', s5, s3, 'Q', s2, s1, 'A', s4, s5]
  ];
}

const GAME_SPECS = [
  { id: 'pinata-wins', tableCode: 'TBL-01', displayName: '365 SLOTS Royale', mode: 'Lion 3x3 Reels · Free Spins', symbols: ['SKULL', 'SOMBRERO', 'MARACAS', 'TACO', 'CHILI'], payouts: [15, 10, 8, 5, 4] },
  { id: 'lucky-cat', tableCode: 'TBL-02', displayName: 'Lucky Cat Fortune', mode: 'Cat 3x3 Reels · Free Spins', symbols: ['CROWN', 'FISH', 'BELL', 'YARN', 'MILK'], payouts: [18, 12, 9, 6, 4] },
  { id: 'golden-dog', tableCode: 'TBL-03', displayName: 'Golden Dog Dash', mode: 'Dog 3x3 Reels · Free Spins', symbols: ['TROPHY', 'BONE', 'PAW', 'COLLAR', 'BALL'], payouts: [16, 11, 8, 5, 4] },
  { id: 'royal-elephant', tableCode: 'TBL-04', displayName: 'Royal Elephant Crown', mode: 'Elephant 3x3 Reels · Free Spins', symbols: ['JEWEL', 'LOTUS', 'TUSK', 'DRUM', 'CROWN'], payouts: [20, 12, 9, 6, 4] },
  { id: 'cyber-wolf', tableCode: 'TBL-05', displayName: 'Cyber Wolf Nights', mode: 'Wolf 3x3 Reels · Free Spins', symbols: ['MOON', 'CRYSTAL', 'FANG', 'COMPASS', 'STAR'], payouts: [18, 12, 8, 6, 4] },
  // 6 Birds
  { id: 'sky-eagle', tableCode: 'TBL-06', displayName: 'Golden Eagle Soar', mode: 'Golden Eagle · Spin-Based 3x3', symbols: ['WING', 'CROWN', 'FEATHER', 'COMPASS', 'NEST'], payouts: [18, 12, 9, 6, 4] },
  { id: 'crimson-phoenix', tableCode: 'TBL-07', displayName: 'Crimson Phoenix Rise', mode: 'Crimson Phoenix · Spin-Based 3x3', symbols: ['FLAME', 'WING', 'FEATHER', 'SUN', 'JEWEL'], payouts: [20, 14, 9, 6, 4] },
  { id: 'emerald-parrot', tableCode: 'TBL-08', displayName: 'Emerald Parrot Party', mode: 'Emerald Parrot · Spin-Based 3x3', symbols: ['PLUME', 'FEATHER', 'BELL', 'WING', 'NEST'], payouts: [16, 11, 8, 5, 4] },
  { id: 'midnight-owl', tableCode: 'TBL-09', displayName: 'Midnight Owl Wisdom', mode: 'Midnight Owl · Spin-Based 3x3', symbols: ['MOON', 'WING', 'CRYSTAL', 'FEATHER', 'STAR'], payouts: [18, 12, 8, 6, 4] },
  { id: 'sapphire-peacock', tableCode: 'TBL-10', displayName: 'Royal Peacock Plume', mode: 'Royal Peacock · Spin-Based 3x3', symbols: ['PLUME', 'JEWEL', 'LOTUS', 'FEATHER', 'CROWN'], payouts: [20, 13, 9, 6, 4] },
  { id: 'frost-falcon', tableCode: 'TBL-11', displayName: 'Frost Falcon Strike', mode: 'Frost Falcon · Spin-Based 3x3', symbols: ['WING', 'CRYSTAL', 'STAR', 'FEATHER', 'COMPASS'], payouts: [18, 12, 8, 5, 4] },
  // 8 Mythic Gods
  { id: 'thunder-zeus', tableCode: 'TBL-12', displayName: 'Olympus Thunder King', mode: 'Thunder King · Spin-Based 3x3', symbols: ['BOLT', 'CROWN', 'HALO', 'WING', 'STAR'], payouts: [20, 14, 10, 6, 4] },
  { id: 'sun-ra', tableCode: 'TBL-13', displayName: 'Solar Ra Dynasty', mode: 'Solar Ra · Spin-Based 3x3', symbols: ['SUN', 'CROWN', 'JEWEL', 'CHAKRA', 'FLAME'], payouts: [20, 13, 9, 6, 4] },
  { id: 'trident-poseidon', tableCode: 'TBL-14', displayName: 'Ocean Trident Lord', mode: 'Ocean Lord · Spin-Based 3x3', symbols: ['TRIDENT', 'JEWEL', 'CRYSTAL', 'CROWN', 'COMPASS'], payouts: [20, 12, 9, 6, 4] },
  { id: 'chakra-hanuman', tableCode: 'TBL-15', displayName: 'Mighty Bajrang Power', mode: 'Mighty Bajrang · Spin-Based 3x3', symbols: ['CHAKRA', 'SUN', 'FLAME', 'DRUM', 'CROWN'], payouts: [20, 14, 9, 6, 4] },
  { id: 'flute-krishna', tableCode: 'TBL-16', displayName: 'Divine Lotus Realm', mode: 'Lotus Deity · Spin-Based 3x3', symbols: ['LOTUS', 'PLUME', 'HALO', 'CHAKRA', 'BELL'], payouts: [18, 12, 9, 6, 4] },
  { id: 'asgard-thor', tableCode: 'TBL-17', displayName: 'Valhalla Hammer Clash', mode: 'Valhalla Thor · Spin-Based 3x3', symbols: ['HAMMER', 'BOLT', 'SHIELD', 'CROWN', 'STAR'], payouts: [20, 13, 9, 6, 4] },
  { id: 'anubis-vault', tableCode: 'TBL-18', displayName: 'Golden Anubis Tomb', mode: 'Golden Anubis · Card-Based 3x3', symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 14, 10, 6, 4] },
  { id: 'fire-agni', tableCode: 'TBL-19', displayName: 'Blazing Agni Flame', mode: 'Blazing Agni · Spin-Based 3x3', symbols: ['FLAME', 'SUN', 'HALO', 'TROPHY', 'CHILI'], payouts: [19, 13, 9, 6, 4] },
  // 8 Hero Legends
  { id: 'iron-titan', tableCode: 'TBL-20', displayName: 'Iron Reactor MK-7', mode: 'Iron Reactor · Spin-Based 3x3', symbols: ['REACTOR', 'BLASTER', 'SHIELD', 'CYBER', 'JET'], payouts: [20, 14, 10, 6, 4] },
  { id: 'spider-striker', tableCode: 'TBL-21', displayName: 'Web Striker Nights', mode: 'Web Striker · Card-Based 3x3', symbols: ['WEB', 'JOKER', 'SPADE', 'HEART', 'STAR'], payouts: [18, 12, 9, 6, 4] },
  { id: 'panther-king', tableCode: 'TBL-22', displayName: 'Vibranium Shadow King', mode: 'Shadow Panther · Spin-Based 3x3', symbols: ['CLAW', 'JEWEL', 'CRYSTAL', 'CROWN', 'PAW'], payouts: [20, 13, 9, 6, 4] },
  { id: 'emerald-smash', tableCode: 'TBL-23', displayName: 'Gamma Titan Smash', mode: 'Gamma Titan · Spin-Based 3x3', symbols: ['GAUNTLET', 'CYBER', 'TROPHY', 'BOLT', 'JEWEL'], payouts: [18, 12, 9, 6, 4] },
  { id: 'star-shield', tableCode: 'TBL-24', displayName: 'Shield Sentinel Valor', mode: 'Shield Valor · Card-Based 3x3', symbols: ['SHIELD', 'STAR', 'CARD_DIAMOND', 'CLUB', 'JOKER'], payouts: [18, 12, 8, 6, 4] },
  { id: 'mystic-sorcerer', tableCode: 'TBL-25', displayName: 'Mystic Portal Sorcerer', mode: 'Portal Mystic · Spin-Based 3x3', symbols: ['PORTAL', 'HEX', 'MOON', 'CRYSTAL', 'COMPASS'], payouts: [20, 14, 9, 6, 4] },
  { id: 'scarlet-witchcraft', tableCode: 'TBL-26', displayName: 'Scarlet Chaos Nova', mode: 'Scarlet Nova · Spin-Based 3x3', symbols: ['HEX', 'PORTAL', 'FLAME', 'HEART', 'CROWN'], payouts: [19, 13, 9, 6, 4] },
  { id: 'cosmic-blaze', tableCode: 'TBL-27', displayName: 'Cosmic Photon Captain', mode: 'Cosmic Captain · Spin-Based 3x3', symbols: ['SUN', 'STAR', 'BOLT', 'WING', 'REACTOR'], payouts: [20, 13, 9, 6, 4] },
  // 8 Mecha Bots
  { id: 'prime-bot', tableCode: 'TBL-28', displayName: 'Optimus Cyber Prime', mode: 'Cyber Prime · Spin-Based 3x3', symbols: ['MATRIX', 'REACTOR', 'CYBER', 'SHIELD', 'GEAR'], payouts: [20, 14, 10, 6, 4] },
  { id: 'bee-striker', tableCode: 'TBL-29', displayName: 'Volt Bee Racer', mode: 'Volt Racer · Spin-Based 3x3', symbols: ['BOLT', 'GEAR', 'CYBER', 'STAR', 'TROPHY'], payouts: [18, 12, 9, 6, 4] },
  { id: 'mega-tron', tableCode: 'TBL-30', displayName: 'Chrome Decepti Core', mode: 'Chrome Core · Card-Based 3x3', symbols: ['BLASTER', 'MATRIX', 'SPADE', 'CRYSTAL', 'GEAR'], payouts: [20, 13, 9, 6, 4] },
  { id: 'dino-mecha', tableCode: 'TBL-31', displayName: 'Rex Mecha Grimlock', mode: 'Rex Mecha · Spin-Based 3x3', symbols: ['FLAME', 'FANG', 'GEAR', 'TROPHY', 'MATRIX'], payouts: [19, 13, 9, 6, 4] },
  { id: 'jet-seeker', tableCode: 'TBL-32', displayName: 'Star Jet Seeker', mode: 'Star Seeker · Spin-Based 3x3', symbols: ['JET', 'WING', 'CYBER', 'COMPASS', 'STAR'], payouts: [18, 12, 9, 6, 4] },
  { id: 'sound-wave', tableCode: 'TBL-33', displayName: 'Cyber Wave Beat', mode: 'Sonic Wave · Spin-Based 3x3', symbols: ['CYBER', 'REACTOR', 'BLASTER', 'HEX', 'GEAR'], payouts: [18, 12, 9, 6, 4] },
  { id: 'shadow-racer', tableCode: 'TBL-34', displayName: 'Drift Shadow Mecha', mode: 'Shadow Drift · Card-Based 3x3', symbols: ['CLUB', 'JEWEL', 'MATRIX', 'CARD_DIAMOND', 'GEAR'], payouts: [19, 12, 9, 6, 4] },
  { id: 'titan-core', tableCode: 'TBL-35', displayName: 'Omega Matrix Core', mode: 'Omega Core · Spin-Based 3x3', symbols: ['MATRIX', 'CROWN', 'CYBER', 'SUN', 'BOLT'], payouts: [20, 14, 10, 6, 4] }
];

const GAMES_CONFIG = GAME_SPECS.reduce((acc, spec) => {
  const [s1, s2, s3, s4, s5] = spec.symbols;
  const [p1, p2, p3, p4, p5] = spec.payouts;
  acc[spec.id] = {
    id: spec.id,
    tableCode: spec.tableCode,
    displayName: spec.displayName,
    mode: spec.mode,
    payTable: { [s1]: p1, [s2]: p2, [s3]: p3, [s4]: p4, [s5]: p5, A: 3, K: 2, Q: 2 },
    reelStrips: buildReelStrips(spec.symbols)
  };
  return acc;
}, {});

function getGameConfig(gameId = 'pinata-wins') {
  return GAMES_CONFIG[gameId] || GAMES_CONFIG['pinata-wins'];
}

function getAllGameConfigs() {
  return Object.values(GAMES_CONFIG);
}

const REEL_STRIPS = GAMES_CONFIG['pinata-wins'].reelStrips;
const PAY_TABLE = GAMES_CONFIG['pinata-wins'].payTable;

const PAYLINES_3X3 = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[2, 0], [1, 1], [0, 2]]
];

function getTodayDayName() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()];
}

function getEffectiveFeasibility(platformState) {
  const day = getTodayDayName();
  const scheduled = platformState?.dailySchedule?.[day] || { baseRtp: 85, description: 'Prime Standard' };
  const override = platformState?.dailyFeasibilityOverride;
  const effectiveRtp =
    override && override.day === day && typeof override.effectiveRtp === 'number'
      ? override.effectiveRtp
      : scheduled.baseRtp;

  return {
    day,
    baseRtp: scheduled.baseRtp,
    customRtp: override?.day === day ? override.effectiveRtp : null,
    effectiveRtp,
    description: scheduled.description || `${day} Schedule`
  };
}

function extractGrid3x3(stops, reelStrips = REEL_STRIPS) {
  const grid = [];
  for (let r = 0; r < 3; r++) {
    const row = [];
    for (let c = 0; c < 3; c++) {
      row.push(reelStrips[c][(stops[c] + r) % 24]);
    }
    grid.push(row);
  }
  return grid;
}

function evaluateGrid3x3(grid, bet, payTable = PAY_TABLE) {
  const wins = [];
  let spinPayout = 0;
  const topSym = Object.keys(payTable)[0] || 'SKULL';

  for (const line of PAYLINES_3X3) {
    const syms = line.map(([r, c]) => grid[r][c]);
    if (syms.includes('SCATTER')) continue;

    const nonWilds = syms.filter((s) => s !== 'WILD');
    const targetSym = nonWilds.length > 0 ? nonWilds[0] : topSym;
    const isMatch = nonWilds.every((s) => s === targetSym);

    if (isMatch && payTable[targetSym]) {
      const mult = payTable[targetSym];
      spinPayout += (bet / 3) * mult;
      for (const [r, c] of line) {
        wins.push({ row: r, col: c });
      }
    }
  }

  return { wins, spinPayout };
}

function pickFeasibilityStops(effectiveRtp, bet, reelStrips = REEL_STRIPS, payTable = PAY_TABLE) {
  const rtp = Math.min(99, Math.max(50, Number(effectiveRtp) || 85));
  const targetHitProb = Math.max(0.16, Math.min(0.46, rtp / 220));
  const roll = crypto.randomBytes(1)[0] / 256;
  const wantWin = roll < targetHitProb;

  let fallbackStops = null;
  for (let attempt = 0; attempt < 45; attempt++) {
    const buf = crypto.randomBytes(3);
    const stops = [buf[0] % 24, buf[1] % 24, buf[2] % 24];
    if (!fallbackStops) fallbackStops = stops;

    const grid = extractGrid3x3(stops, reelStrips);
    const { spinPayout } = evaluateGrid3x3(grid, bet, payTable);
    if (wantWin && spinPayout > 0) return stops;
    if (!wantWin && spinPayout === 0) return stops;
  }

  return fallbackStops;
}

function splitBetForOwnerAndPool(betAmount) {
  const bet = Math.max(0, Number(betAmount) || 0);
  const ownerCut = Math.round(bet * 0.30);
  const poolCut = bet - ownerCut;
  return { ownerCut, poolCut };
}

function calculateAge(dobString) {
  if (!dobString) return 0;
  const birthDate = new Date(dobString);
  if (isNaN(birthDate.getTime())) return 0;
  const ageDifMs = Date.now() - birthDate.getTime();
  const ageDate = new Date(ageDifMs);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

function normalizePhone(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (!digits) return '';
  return digits.length > 10 ? digits.slice(-10) : digits;
}

module.exports = {
  GAMES_CONFIG,
  getGameConfig,
  getAllGameConfigs,
  REEL_STRIPS,
  PAY_TABLE,
  getTodayDayName,
  getEffectiveFeasibility,
  extractGrid3x3,
  evaluateGrid3x3,
  pickFeasibilityStops,
  splitBetForOwnerAndPool,
  calculateAge,
  normalizePhone
};
