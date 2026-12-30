const crypto = require('crypto');

const GRID_5X5_IDS = new Set([
  'royal-elephant',
  'cyber-wolf',
  'crimson-phoenix',
  'sapphire-peacock',
  'thunder-zeus',
  'chakra-hanuman',
  'trident-poseidon',
  'iron-titan',
  'panther-king',
  'cosmic-blaze',
  'prime-bot',
  'ben10-omnitrix',
  'chhota-bheem'
]);

function buildReelStrips([s1, s2, s3, s4, s5], cols = 3) {
  const strips3 = [
    ['A', s2, s5, s1, s4, s3, 'K', 'SCATTER', 'A', s5, s2, 'WILD', 'Q', s1, s4, 'A', s3, 'K', s5, s2, 'Q', s1, 'A', s3],
    [s1, s4, 'A', s2, s3, 'Q', s5, 'K', s1, 'WILD', s4, 'A', s2, 'SCATTER', s3, s5, 'Q', s1, 'A', s4, s2, 'K', s3, s5],
    ['K', s3, s1, s2, s4, 'A', s5, 'WILD', 'Q', s3, s1, 'SCATTER', s2, 'A', s4, 'K', s5, s3, 'Q', s2, s1, 'A', s4, s5]
  ];
  if (cols !== 5) return strips3;
  return [
    ...strips3,
    [s2, 'A', s4, s1, 'K', s3, 'WILD', s5, 'Q', s2, s4, 'A', 'SCATTER', s1, s3, 'K', s5, 'Q', s2, s4, 'A', s1, 'K', s3],
    ['Q', s5, s2, 'A', s1, s4, 'K', s3, s5, 'SCATTER', s2, 'Q', s1, 'WILD', s4, 'A', s3, s5, 'K', s2, s4, 'Q', s1, s3]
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
  // 3 Mecha Bots + 5 Cartoon Stars
  { id: 'prime-bot', tableCode: 'TBL-28', displayName: 'Optimus Cyber Prime', mode: 'Cyber Prime · Spin-Based 3x3', symbols: ['MATRIX', 'REACTOR', 'CYBER', 'SHIELD', 'GEAR'], payouts: [20, 14, 10, 6, 4] },
  { id: 'bee-striker', tableCode: 'TBL-29', displayName: 'Volt Bee Racer', mode: 'Volt Racer · Spin-Based 3x3', symbols: ['BOLT', 'GEAR', 'CYBER', 'STAR', 'TROPHY'], payouts: [18, 12, 9, 6, 4] },
  { id: 'ben10-omnitrix', tableCode: 'TBL-30', displayName: 'Ben 10 Omnitrix Spin', mode: 'Alien Omnitrix · Spin-Based 3x3', symbols: ['OMNITRIX', 'FLAME', 'CRYSTAL', 'GAUNTLET', 'BOLT'], payouts: [20, 14, 10, 6, 4] },
  { id: 'dino-mecha', tableCode: 'TBL-31', displayName: 'Rex Mecha Grimlock', mode: 'Rex Mecha · Spin-Based 3x3', symbols: ['FLAME', 'FANG', 'GEAR', 'TROPHY', 'MATRIX'], payouts: [19, 13, 9, 6, 4] },
  { id: 'chhota-bheem', tableCode: 'TBL-32', displayName: 'Chhota Bheem Laddoo', mode: 'Chhota Bheem · Spin-Based 3x3', symbols: ['LADDOO', 'GADA', 'CROWN', 'DRUM', 'TROPHY'], payouts: [20, 14, 9, 6, 4] },
  { id: 'dora-pocket', tableCode: 'TBL-33', displayName: 'Robo Pocket Gadget', mode: 'Pocket Bot · Spin-Based 3x3', symbols: ['BELL', 'DORAYAKI', 'COPTER', 'DOOR', 'STAR'], payouts: [19, 13, 9, 6, 4] },
  { id: 'spark-pika', tableCode: 'TBL-34', displayName: 'Spark Pika Volt', mode: 'Spark Pika · Card-Based 3x3', symbols: ['ORB', 'BOLT', 'STAR', 'CARD_DIAMOND', 'HEART'], payouts: [20, 14, 10, 6, 4] },
  { id: 'motu-samosa', tableCode: 'TBL-35', displayName: 'Motu Samosa Dash', mode: 'Motu Samosa · Spin-Based 3x3', symbols: ['SAMOSA', 'CHAI', 'BADGE', 'TROPHY', 'BELL'], payouts: [20, 13, 9, 6, 4] },
  // 15 Interactive Card Table Games (50 Total Games)
  { id: 'andar-bahar', tableCode: 'TBL-36', displayName: 'Andar Bahar Royale', mode: 'Andar Bahar · Card Table', engineType: 'card-table', cardGameKind: 'andar-bahar', symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 5, 3] },
  { id: 'teen-patti', tableCode: 'TBL-37', displayName: 'Teen Patti 3-Card', mode: 'Teen Patti · Card Table', engineType: 'card-table', cardGameKind: 'teen-patti', symbols: ['JOKER', 'CROWN', 'SPADE', 'HEART', 'CARD_DIAMOND'], payouts: [20, 15, 10, 6, 4] },
  { id: 'dragon-tiger', tableCode: 'TBL-38', displayName: 'Dragon Tiger Clash', mode: 'Dragon Tiger · Card Table', engineType: 'card-table', cardGameKind: 'dragon-tiger', symbols: ['FLAME', 'CLAW', 'SPADE', 'HEART', 'CLUB'], payouts: [20, 12, 8, 6, 4] },
  { id: 'poker-kingdom', tableCode: 'TBL-39', displayName: 'Poker Kingdom', mode: '5-Card Hold & Draw · Card Table', engineType: 'card-table', cardGameKind: 'poker-kingdom', symbols: ['CROWN', 'JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND'], payouts: [25, 15, 10, 6, 4] },
  { id: 'seven-up-down', tableCode: 'TBL-40', displayName: '7 Up Down Cards', mode: '7 Up Down · Card Table', engineType: 'card-table', cardGameKind: 'seven-up-down', symbols: ['STAR', 'HEART', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [18, 12, 8, 5, 3] },
  { id: 'royal-rummy', tableCode: 'TBL-41', displayName: 'Royal Rummy 3-Card', mode: 'Royal Rummy · Card Table', engineType: 'card-table', cardGameKind: 'teen-patti', symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 14, 9, 6, 4] },
  { id: 'blackjack-21', tableCode: 'TBL-42', displayName: 'Blackjack 21 VIP', mode: 'Blackjack 21 · Card Table', engineType: 'card-table', cardGameKind: 'blackjack-21', symbols: ['SPADE', 'JOKER', 'CROWN', 'HEART', 'CARD_DIAMOND'], payouts: [20, 14, 10, 6, 4] },
  { id: 'baccarat-royale', tableCode: 'TBL-43', displayName: 'Baccarat Royale', mode: 'Baccarat · Card Table', engineType: 'card-table', cardGameKind: 'baccarat-royale', symbols: ['CROWN', 'HEART', 'CARD_DIAMOND', 'SPADE', 'CLUB'], payouts: [18, 12, 8, 5, 3] },
  { id: 'bajrang-teen-patti', tableCode: 'TBL-44', displayName: 'Bajrang Teen Patti', mode: 'Bajrang Patti · Card Table', engineType: 'card-table', cardGameKind: 'teen-patti', symbols: ['CHAKRA', 'JOKER', 'CROWN', 'SPADE', 'HEART'], payouts: [20, 14, 10, 6, 4] },
  { id: 'lion-poker-club', tableCode: 'TBL-45', displayName: 'Lion Poker Club', mode: 'Lion Poker · Card Table', engineType: 'card-table', cardGameKind: 'poker-kingdom', symbols: ['CROWN', 'JOKER', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [24, 15, 10, 6, 4] },
  { id: 'bheem-andar-bahar', tableCode: 'TBL-46', displayName: 'Bheem Andar Bahar', mode: 'Bheem Andar Bahar · Card Table', engineType: 'card-table', cardGameKind: 'andar-bahar', symbols: ['LADDOO', 'JOKER', 'SPADE', 'HEART', 'CLUB'], payouts: [20, 12, 8, 5, 3] },
  { id: 'wolf-dragon-tiger', tableCode: 'TBL-47', displayName: 'Wolf Dragon Tiger', mode: 'Wolf Clash · Card Table', engineType: 'card-table', cardGameKind: 'dragon-tiger', symbols: ['FANG', 'MOON', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 6, 4] },
  { id: 'domino-hi-lo', tableCode: 'TBL-48', displayName: 'Domino Hi-Lo Flip', mode: 'Domino Hi-Lo · Card Table', engineType: 'card-table', cardGameKind: 'seven-up-down', symbols: ['STAR', 'CARD_DIAMOND', 'CLUB', 'SPADE', 'HEART'], payouts: [18, 12, 8, 5, 3] },
  { id: 'iron-blackjack', tableCode: 'TBL-49', displayName: 'Iron Tech 21 Cards', mode: 'Iron Blackjack · Card Table', engineType: 'card-table', cardGameKind: 'blackjack-21', symbols: ['REACTOR', 'SPADE', 'JOKER', 'HEART', 'CARD_DIAMOND'], payouts: [20, 14, 10, 6, 4] },
  { id: 'ben10-baccarat', tableCode: 'TBL-50', displayName: 'Omnitrix Baccarat', mode: 'Omnitrix Baccarat · Card Table', engineType: 'card-table', cardGameKind: 'baccarat-royale', symbols: ['OMNITRIX', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 5, 3] }
];

const GAMES_CONFIG = GAME_SPECS.reduce((acc, spec) => {
  const [s1, s2, s3, s4, s5] = spec.symbols;
  const [p1, p2, p3, p4, p5] = spec.payouts;
  const gridSize = GRID_5X5_IDS.has(spec.id) ? 5 : 3;
  acc[spec.id] = {
    id: spec.id,
    tableCode: spec.tableCode,
    displayName: spec.displayName,
    gridSize,
    engineType: spec.engineType || 'slot',
    cardGameKind: spec.cardGameKind || null,
    mode: gridSize === 5 ? spec.mode.replace('3x3', '5x5') : spec.mode,
    payTable: { [s1]: p1, [s2]: p2, [s3]: p3, [s4]: p4, [s5]: p5, A: 3, K: 2, Q: 2 },
    reelStrips: buildReelStrips(spec.symbols, gridSize)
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

const PAYLINES_5X5 = [
  [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
  [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]],
  [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
  [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4]],
  [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]],
  [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
  [[4, 0], [3, 1], [2, 2], [1, 3], [0, 4]],
  [[0, 0], [1, 1], [2, 2], [1, 3], [0, 4]],
  [[4, 0], [3, 1], [2, 2], [3, 3], [4, 4]]
];

function getTodayDayName() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[new Date().getDay()];
}

function getTodayDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeDateList(dates) {
  if (!Array.isArray(dates)) return [];
  const valid = new Set();
  for (const raw of dates) {
    const str = String(raw || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
      valid.add(str);
    }
  }
  return Array.from(valid).sort();
}

function isNoWinDateActive(platformState, dateStr = getTodayDateString()) {
  const list = normalizeDateList(platformState?.noWinDates);
  return list.includes(String(dateStr || '').trim());
}

function getEffectiveFeasibility(platformState) {
  const day = getTodayDayName();
  const todayDate = getTodayDateString();
  const noWinDates = normalizeDateList(platformState?.noWinDates);
  const isNoWinToday = noWinDates.includes(todayDate);
  const scheduled = platformState?.dailySchedule?.[day] || { baseRtp: 85, description: 'Prime Standard' };
  const override = platformState?.dailyFeasibilityOverride;
  const effectiveRtp =
    override && override.day === day && typeof override.effectiveRtp === 'number'
      ? override.effectiveRtp
      : scheduled.baseRtp;

  return {
    day,
    todayDate,
    noWinDates,
    isNoWinToday,
    baseRtp: scheduled.baseRtp,
    customRtp: override?.day === day ? override.effectiveRtp : null,
    effectiveRtp,
    description: scheduled.description || `${day} Schedule`
  };
}

function extractGrid(stops, reelStrips = REEL_STRIPS, gridSize = 3) {
  const size = gridSize === 5 ? 5 : 3;
  const grid = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) {
      const strip = reelStrips[c] || reelStrips[c % reelStrips.length];
      row.push(strip[(stops[c] + r) % 24]);
    }
    grid.push(row);
  }
  return grid;
}

function extractGrid3x3(stops, reelStrips = REEL_STRIPS) {
  return extractGrid(stops, reelStrips, 3);
}

function evaluateGrid(grid, bet, payTable = PAY_TABLE, gridSize = 3) {
  const size = gridSize === 5 ? 5 : 3;
  const wins = [];
  let spinPayout = 0;
  const topSym = Object.keys(payTable)[0] || 'SKULL';

  if (size === 3) {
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

  for (const line of PAYLINES_5X5) {
    const syms = line.map(([r, c]) => grid[r][c]);
    let targetSym = syms.find((s) => s !== 'WILD' && s !== 'SCATTER') || topSym;
    if (syms[0] === 'SCATTER') continue;
    let streak = 0;
    for (const s of syms) {
      if (s === 'SCATTER') break;
      if (s === 'WILD' || s === targetSym) {
        streak++;
      } else {
        break;
      }
    }
    if (streak >= 3 && payTable[targetSym]) {
      const multScale = streak === 5 ? 2.5 : streak === 4 ? 1.6 : 1;
      spinPayout += (bet / 5) * payTable[targetSym] * multScale;
      for (let i = 0; i < streak; i++) {
        const [r, c] = line[i];
        wins.push({ row: r, col: c });
      }
    }
  }

  return { wins, spinPayout };
}

function evaluateGrid3x3(grid, bet, payTable = PAY_TABLE) {
  return evaluateGrid(grid, bet, payTable, 3);
}

function countScattersInGrid(grid) {
  let count = 0;
  for (const row of grid) {
    for (const sym of row) {
      if (sym === 'SCATTER') count++;
    }
  }
  return count;
}

function pickFeasibilityStops(effectiveRtp, bet, reelStrips = REEL_STRIPS, payTable = PAY_TABLE, gridSize = 3, forceNoWin = false) {
  const size = gridSize === 5 ? 5 : 3;
  const rtp = Math.min(99, Math.max(50, Number(effectiveRtp) || 85));
  const targetHitProb = Math.max(0.16, Math.min(0.46, rtp / 220));
  const roll = crypto.randomBytes(1)[0] / 256;
  const wantWin = forceNoWin ? false : roll < targetHitProb;
  const maxAttempts = forceNoWin ? 120 : 45;

  let fallbackStops = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const buf = crypto.randomBytes(size);
    const stops = Array.from({ length: size }, (_, i) => buf[i] % 24);
    if (!fallbackStops) fallbackStops = stops;

    const grid = extractGrid(stops, reelStrips, size);
    const { spinPayout } = evaluateGrid(grid, bet, payTable, size);
    if (forceNoWin) {
      if (spinPayout === 0 && countScattersInGrid(grid) < 3) return stops;
      continue;
    }
    if (wantWin && spinPayout > 0) return stops;
    if (!wantWin && spinPayout === 0) return stops;
  }

  if (forceNoWin) {
    for (let s0 = 0; s0 < 24; s0++) {
      for (let s1 = 0; s1 < 24; s1++) {
        const stops = size === 5
          ? [s0, s1, (s0 + 3) % 24, (s1 + 7) % 24, (s0 + s1 + 11) % 24]
          : [s0, s1, (s0 + s1 + 5) % 24];
        const grid = extractGrid(stops, reelStrips, size);
        const { spinPayout } = evaluateGrid(grid, bet, payTable, size);
        if (spinPayout === 0 && countScattersInGrid(grid) < 3) return stops;
      }
    }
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
  getTodayDateString,
  normalizeDateList,
  isNoWinDateActive,
  getEffectiveFeasibility,
  extractGrid,
  extractGrid3x3,
  evaluateGrid,
  evaluateGrid3x3,
  pickFeasibilityStops,
  splitBetForOwnerAndPool,
  calculateAge,
  normalizePhone
};
