/**
 * Mathematical Engine for SPIN ROYALE 3-Reel Slot Game
 * Implements certified versions:
 * - v1.2-pairs-rtp85 (Any-Pair + 3-of-a-Kind, 85% Target RTP)
 * - v1.1-rtp85 (777x Jackpot + 2 Cherries, 85.01% Target RTP)
 * - v1.0-rtp95 (1000x Jackpot + 2 Cherries, 94.90% Target RTP)
 */

// 1. Certified 32-Stop Reel Strip (Interleaved layout from engine spec)
export const STRIP = [
  'C','M','L','C','B','M','C','L','M','C',
  'D','M','C','L','B','C','M','7','C','L',
  'M','B','C','M','L','C','D','M','B','C',
  'L','C'
];

// Backwards-compatible alias for existing code
export const REEL_STRIP = STRIP;

export const SYMBOLS = {
  SEVEN: '7',
  DIAMOND: 'D',
  BAR: 'B',
  BELL: 'L',
  MELON: 'M',
  CHERRY: 'C'
};

export const SYMBOL_NAMES = {
  '7': 'Seven',
  D: 'Diamond',
  B: 'BAR',
  L: 'Bell',
  M: 'Melon',
  C: 'Cherry'
};

export const SYMBOL_PLURALS = {
  '7': 'Sevens',
  D: 'Diamonds',
  B: 'BARs',
  L: 'Bells',
  M: 'Melons',
  C: 'Cherries'
};

export const TOTAL_COMBINATIONS = 32 * 32 * 32; // 32,768

// Validate strip counts at load time
(function checkStrip() {
  const want = { '7': 1, D: 2, B: 4, L: 6, M: 8, C: 11 };
  const have = {};
  STRIP.forEach(s => { have[s] = (have[s] || 0) + 1; });
  if (STRIP.length !== 32) throw new Error('Reel strip must have 32 stops');
  Object.keys(want).forEach(k => {
    if (have[k] !== want[k]) throw new Error(`Reel strip count wrong for ${k}`);
  });
})();

// Allowed bet sizes
export const ALLOWED_BETS = [1, 2, 3, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100];

// Paytable definitions by certified game version
export const GAME_VERSIONS = {
  '1.2-pairs-rtp85': {
    id: '1.2-pairs-rtp85',
    name: 'Version 1.2 (Pairs + Trios · 85% RTP)',
    shortName: 'v1.2 (85% Pairs)',
    targetRtp: 85.0,
    hasPairs: true,
    pay3: { '7': 150, D: 50, B: 20, L: 8, M: 3, C: 2 },
    pay2: { '7': 10, D: 4, B: 2, L: 1, M: 1, C: 1 },
    volatility: 5.36
  },
  '1.1-rtp85': {
    id: '1.1-rtp85',
    name: 'Version 1.1 (Classic 777x · 85.01% RTP)',
    shortName: 'v1.1 (85% Classic)',
    targetRtp: 85.01,
    hasPairs: false,
    pay3: { '7': 777, D: 100, B: 40, L: 20, M: 10, C: 5 },
    pay2Cherries: 1,
    volatility: 5.3587
  },
  '1.0-rtp95': {
    id: '1.0-rtp95',
    name: 'Version 1.0 (High RTP 1000x · 94.90% RTP)',
    shortName: 'v1.0 (94.90%)',
    targetRtp: 94.90,
    hasPairs: false,
    pay3: { '7': 1000, D: 150, B: 50, L: 23, M: 10, C: 6 },
    pay2Cherries: 1,
    volatility: 6.8365
  }
};

export const DEFAULT_GAME_VERSION = '1.2-pairs-rtp85';

/**
 * Returns matching pair symbol if exactly two symbols match, or null
 */
export function pairSymbol(line) {
  if (line[0] === line[1] && line[1] === line[2]) return null;
  if (line[0] === line[1] || line[0] === line[2]) return line[0];
  if (line[1] === line[2]) return line[1];
  return null;
}

/**
 * Evaluates line multiplier for given game version
 */
export function evaluateLine(line, versionId = DEFAULT_GAME_VERSION) {
  const ver = GAME_VERSIONS[versionId] || GAME_VERSIONS[DEFAULT_GAME_VERSION];

  // 1. Three of a kind
  if (line[0] === line[1] && line[1] === line[2]) {
    const sym = line[0];
    const mult = ver.pay3[sym] || 0;
    return {
      multiplier: mult,
      pattern: `Three ${SYMBOL_PLURALS[sym]}`,
      type: 'THREE_OF_A_KIND',
      winningSymbol: sym
    };
  }

  // 2. Pairs logic (v1.2-pairs-rtp85)
  if (ver.hasPairs) {
    const p = pairSymbol(line);
    if (p) {
      const mult = ver.pay2[p] || 0;
      return {
        multiplier: mult,
        pattern: `Two ${SYMBOL_PLURALS[p]}`,
        type: 'PAIR',
        winningSymbol: p
      };
    }
  } else {
    // 3. Any 2 Cherries logic (v1.1 & v1.0)
    const cherries = line.filter(s => s === 'C').length;
    if (cherries === 2) {
      return {
        multiplier: ver.pay2Cherries || 1,
        pattern: 'Two Cherries',
        type: 'TWO_CHERRIES',
        winningSymbol: 'C'
      };
    }
  }

  return {
    multiplier: 0,
    pattern: 'No win this time',
    type: 'NONE',
    winningSymbol: null
  };
}

/**
 * Unbiased CSPRNG 32-stop selector using RFC 4086 Web Crypto
 * 256 is an exact multiple of 32 (256 / 32 = 8), zero modulo bias
 */
export function randomStops() {
  const b = new Uint8Array(3);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(b);
  } else {
    // Fallback for Node SSR / server environment
    try {
      const crypto = require('crypto');
      crypto.randomFillSync(b);
    } catch {
      for (let i = 0; i < 3; i++) b[i] = Math.floor(Math.random() * 256);
    }
  }
  return [b[0] & 31, b[1] & 31, b[2] & 31];
}

/**
 * Backwards compatibility helper for uniform random integer
 */
export function csprngUniform(min, max) {
  const range = max - min + 1;
  const b = new Uint8Array(1);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(b);
  } else {
    try {
      const crypto = require('crypto');
      crypto.randomFillSync(b);
    } catch {
      b[0] = Math.floor(Math.random() * 256);
    }
  }
  return min + (b[0] % range);
}

/**
 * Generate permanent cryptographic Spin ID (e.g. #8F2A-91C)
 */
export function generateSpinId() {
  const b = new Uint8Array(4);
  if (typeof window !== 'undefined' && window.crypto) {
    window.crypto.getRandomValues(b);
  } else {
    try {
      const crypto = require('crypto');
      crypto.randomFillSync(b);
    } catch {
      for (let i = 0; i < 4; i++) b[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(b, x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
  return '#' + hex.slice(0, 4) + '-' + hex.slice(4, 7);
}

/**
 * Evaluates spin by stops
 */
export function evaluateSpin(stops, versionId = DEFAULT_GAME_VERSION) {
  const line = [STRIP[stops[0]], STRIP[stops[1]], STRIP[stops[2]]];
  const evalResult = evaluateLine(line, versionId);

  return {
    stops,
    line,
    multiplier: evalResult.multiplier,
    isWin: evalResult.multiplier > 0,
    winPattern: evalResult.multiplier > 0 ? `${evalResult.pattern} (${evalResult.multiplier}×)` : 'No win',
    type: evalResult.type,
    winningSymbol: evalResult.winningSymbol
  };
}

/**
 * Play a complete spin cycle with server-authoritative CSPRNG
 */
export function executeSpin(bet, versionId = DEFAULT_GAME_VERSION) {
  const stops = randomStops();
  const evalResult = evaluateSpin(stops, versionId);
  const win = bet * evalResult.multiplier;

  return {
    spinId: generateSpinId(),
    timestamp: new Date().toISOString(),
    bet,
    stops,
    line: evalResult.line,
    multiplier: evalResult.multiplier,
    win,
    isWin: evalResult.isWin,
    winPattern: evalResult.winPattern,
    winningSymbol: evalResult.winningSymbol,
    version: versionId,
    rngVersion: 'CSPRNG-RFC4086'
  };
}

/**
 * Deterministic number formatter for coins.
 * Guarantees identical output on both SSR (Server) and Client (Hydration).
 * Prevents Next.js locale hydration mismatch errors.
 */
export function formatCoins(num) {
  if (num === null || num === undefined || isNaN(Number(num))) return '0';
  const parts = Math.round(Number(num)).toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

/**
 * Precompute all 32,768 theoretical combinations for a game version
 */
export function computeTable(versionId = DEFAULT_GAME_VERSION) {
  const ver = GAME_VERSIONS[versionId] || GAME_VERSIONS[DEFAULT_GAME_VERSION];
  const ways = {};
  let sum = 0;
  let sum2 = 0;
  let hits = 0;
  let profitHits = 0;

  for (let a = 0; a < 32; a++) {
    for (let b = 0; b < 32; b++) {
      for (let c = 0; c < 32; c++) {
        const line = [STRIP[a], STRIP[b], STRIP[c]];
        const res = evaluateLine(line, versionId);
        const m = res.multiplier;
        sum += m;
        sum2 += m * m;
        if (m > 0) hits++;
        if (m > 1) profitHits++;

        let key = 'none';
        if (line[0] === line[1] && line[1] === line[2]) {
          key = line[0];
        } else if (ver.hasPairs) {
          const p = pairSymbol(line);
          if (p) key = 'p' + p;
        } else if (res.type === 'TWO_CHERRIES') {
          key = '2C';
        }
        ways[key] = (ways[key] || 0) + 1;
      }
    }
  }

  const mean = sum / TOTAL_COMBINATIONS;
  const hitRate = hits / TOTAL_COMBINATIONS;
  const profitRate = profitHits / TOTAL_COMBINATIONS;
  const variance = sum2 / TOTAL_COMBINATIONS - mean * mean;
  const sigma = Math.sqrt(Math.max(0, variance));

  return {
    version: versionId,
    ways,
    rtp: mean,
    rtpPercent: (mean * 100).toFixed(2),
    houseEdgePercent: ((1 - mean) * 100).toFixed(2),
    hitRate,
    hitRatePercent: (hitRate * 100).toFixed(1),
    profitRate,
    profitRatePercent: (profitRate * 100).toFixed(1),
    sigma: Number(sigma.toFixed(4)),
    totalCombinations: TOTAL_COMBINATIONS
  };
}

/**
 * Fast batch simulation for Monte Carlo audit verification
 */
export function simulateRtp(numSpins = 100000, versionId = DEFAULT_GAME_VERSION) {
  const table = computeTable(versionId);
  let paid = 0;
  let hits = 0;
  let done = 0;

  const CHUNK = 20000;
  const buf = new Uint8Array(CHUNK * 3);

  while (done < numSpins) {
    const k = Math.min(CHUNK, numSpins - done);
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(buf.subarray(0, k * 3));
    } else {
      try {
        const crypto = require('crypto');
        crypto.randomFillSync(buf.subarray(0, k * 3));
      } catch {
        for (let j = 0; j < k * 3; j++) buf[j] = Math.floor(Math.random() * 256);
      }
    }

    for (let i = 0; i < k; i++) {
      const line = [
        STRIP[buf[i * 3] & 31],
        STRIP[buf[i * 3 + 1] & 31],
        STRIP[buf[i * 3 + 2] & 31]
      ];
      const res = evaluateLine(line, versionId);
      paid += res.multiplier;
      if (res.multiplier > 0) hits++;
    }
    done += k;
  }

  const measuredRtp = (paid / numSpins) * 100;
  const measuredHitRate = (hits / numSpins) * 100;
  const marginOfError = (1.96 * table.sigma / Math.sqrt(numSpins)) * 100;
  const expectedRtp = table.rtp * 100;
  const minExpectedRtp = expectedRtp - marginOfError;
  const maxExpectedRtp = expectedRtp + marginOfError;
  const passed = measuredRtp >= minExpectedRtp && measuredRtp <= maxExpectedRtp;

  return {
    numSpins,
    measuredRtp: measuredRtp.toFixed(2),
    measuredHitRate: measuredHitRate.toFixed(1),
    theoreticalRtp: expectedRtp.toFixed(2),
    marginOfError: marginOfError.toFixed(2),
    minExpectedRtp: minExpectedRtp.toFixed(2),
    maxExpectedRtp: maxExpectedRtp.toFixed(2),
    passed
  };
}

/**
 * Bankroll Reserve Formula
 */
export function calculateBankrollReserve(maxBet = 5000, dailySpins = 20000, playerBalances = 245500, versionId = DEFAULT_GAME_VERSION) {
  const ver = GAME_VERSIONS[versionId] || GAME_VERSIONS[DEFAULT_GAME_VERSION];
  const maxMultiplier = ver.pay3['7'] || 150;
  const sigma = ver.volatility || 5.36;

  const maxWinReserve = maxBet * maxMultiplier;
  const swingReserve = Math.round(3 * sigma * maxBet * Math.sqrt(dailySpins));
  const totalRequired = maxWinReserve + swingReserve + playerBalances;

  return {
    maxWinReserve,
    swingReserve,
    playerBalances,
    totalRequired
  };
}

/**
 * Daily Win Feasibility System (Spec Requirement 12)
 * Feasibility of winning changes by day of the week or via Owner setting.
 */
export const DAILY_FEASIBILITY_SCHEDULE = {
  Sunday: { dayIndex: 0, baseRtp: 90.0, description: 'Sunday Super Spin (High Feasibility)', volatilityFactor: 1.05 },
  Monday: { dayIndex: 1, baseRtp: 78.0, description: 'Monday Conservative (Standard Low)', volatilityFactor: 0.95 },
  Tuesday: { dayIndex: 2, baseRtp: 82.0, description: 'Tuesday Steady (Balanced Feasibility)', volatilityFactor: 1.0 },
  Wednesday: { dayIndex: 3, baseRtp: 85.0, description: 'Wednesday Prime (Certified 85%)', volatilityFactor: 1.0 },
  Thursday: { dayIndex: 4, baseRtp: 88.0, description: 'Thursday Boost (Enhanced Feasibility)', volatilityFactor: 1.02 },
  Friday: { dayIndex: 5, baseRtp: 92.0, description: 'Friday Fiesta (High Weekend Boost)', volatilityFactor: 1.08 },
  Saturday: { dayIndex: 6, baseRtp: 95.0, description: 'Mega Saturday Jackpot (Peak Feasibility)', volatilityFactor: 1.12 }
};

export function getTodayDayName() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayIndex = new Date().getDay();
  return days[todayIndex];
}

export function getTodayDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function normalizeDateList(dates) {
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

export function getDefaultDailyFeasibility(dayName = getTodayDayName()) {
  return DAILY_FEASIBILITY_SCHEDULE[dayName] || DAILY_FEASIBILITY_SCHEDULE.Wednesday;
}

/**
 * Owner 30% Direct Cut & 70% Revolving Prize Pool (Spec Section 5.1)
 * - 30% of every bet directly goes to the Owner's Account (Platform Margin).
 * - 70% of every bet revolves inside the Player Payout Pool for user winnings & losses.
 */
export function splitBetForOwnerAndPool(betAmount) {
  const bet = Math.max(0, Number(betAmount) || 0);
  const ownerCut = Math.round(bet * 0.30);
  const poolCut = bet - ownerCut;
  return {
    ownerCut, // 30% directly to Owner Account
    poolCut   // 70% to Player Payout Pool
  };
}

/**
 * Turnover / Wagering Requirement Checker (Spec Requirements 14 & 15)
 * Withdrawal unlocked only when user has spun 100% of their initially inserted amount.
 */
export function calculateTurnoverProgress(initialDeposit = 0, totalSpun = 0) {
  const deposit = Math.max(0, Number(initialDeposit) || 0);
  const spun = Math.max(0, Number(totalSpun) || 0);

  if (deposit === 0) {
    return {
      isEligible: true,
      initialDeposit: 0,
      totalSpun: spun,
      remainingToSpin: 0,
      progressPct: 100
    };
  }

  const isEligible = spun >= deposit;
  const remainingToSpin = Math.max(0, deposit - spun);
  const progressPct = Math.min(100, Math.round((spun / deposit) * 100));

  return {
    isEligible,
    initialDeposit: deposit,
    totalSpun: spun,
    remainingToSpin,
    progressPct
  };
}
