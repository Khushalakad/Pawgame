/**
 * Mathematical engine for SPIN ROYALE 3-Reel Slot Game
 * Strictly following "Online Slot Game Product & Algorithm Logic" Specification v1.0
 */

// 1. Reel Strip Configuration (Page 3 of Specification)
// 32 stops per reel. Identical on all 3 reels.
// 7 (1 stop), ◆ Diamond (2 stops), BAR (4 stops), 🔔 Bell (6 stops), 🍉 Melon (8 stops), 🍒 Cherry (11 stops)
export const REEL_CONFIG = {
  STOPS_PER_REEL: 32,
  TOTAL_COMBINATIONS: 32768, // 32 * 32 * 32
  THEORETICAL_RTP: 0.9490,   // 94.90%
  HOUSE_EDGE: 0.0510,        // 5.10%
  HIT_RATE: 0.2977,          // 29.77% (~1 in 3.36 spins)
  VOLATILITY: 6.8365,        // Standard deviation per 1 coin bet
};

export const SYMBOLS = {
  SEVEN: '7',
  DIAMOND: '◆',
  BAR: 'BAR',
  BELL: '🔔',
  MELON: '🍉',
  CHERRY: '🍒',
};

// Exact 32-stop reel strip array mapping
export const REEL_STRIP = [
  SYMBOLS.SEVEN,                     // Stop 0: 7 (1 stop = 3.125%)
  SYMBOLS.DIAMOND, SYMBOLS.DIAMOND,  // Stops 1-2: ◆ (2 stops = 6.25%)
  SYMBOLS.BAR, SYMBOLS.BAR, SYMBOLS.BAR, SYMBOLS.BAR, // Stops 3-6: BAR (4 stops = 12.5%)
  SYMBOLS.BELL, SYMBOLS.BELL, SYMBOLS.BELL, SYMBOLS.BELL, SYMBOLS.BELL, SYMBOLS.BELL, // Stops 7-12: 🔔 (6 stops = 18.75%)
  SYMBOLS.MELON, SYMBOLS.MELON, SYMBOLS.MELON, SYMBOLS.MELON, // Stops 13-20: 🍉 (8 stops = 25.0%)
  SYMBOLS.MELON, SYMBOLS.MELON, SYMBOLS.MELON, SYMBOLS.MELON,
  SYMBOLS.CHERRY, SYMBOLS.CHERRY, SYMBOLS.CHERRY, SYMBOLS.CHERRY, // Stops 21-31: 🍒 (11 stops = 34.375%)
  SYMBOLS.CHERRY, SYMBOLS.CHERRY, SYMBOLS.CHERRY, SYMBOLS.CHERRY,
  SYMBOLS.CHERRY, SYMBOLS.CHERRY, SYMBOLS.CHERRY
];

// Paytable multiplier rules (Page 3 & Page 11 of Specification)
export const PAYTABLE = [
  {
    pattern: '7 7 7',
    symbols: ['7', '7', '7'],
    payout: 1000,
    ways: 1,
    probability: '1 in 32,768',
    rtpShare: '3.05%',
    name: 'Three 7s Jackpot'
  },
  {
    pattern: '◆ ◆ ◆',
    symbols: ['◆', '◆', '◆'],
    payout: 150,
    ways: 8,
    probability: '1 in 4,096',
    rtpShare: '3.66%',
    name: 'Three Diamonds'
  },
  {
    pattern: 'BAR BAR BAR',
    symbols: ['BAR', 'BAR', 'BAR'],
    payout: 50,
    ways: 64,
    probability: '1 in 512',
    rtpShare: '9.77%',
    name: 'Three BARs'
  },
  {
    pattern: '🔔 🔔 🔔',
    symbols: ['🔔', '🔔', '🔔'],
    payout: 23,
    ways: 216,
    probability: '1 in 151.7',
    rtpShare: '15.16%',
    name: 'Three Bells'
  },
  {
    pattern: '🍉 🍉 🍉',
    symbols: ['🍉', '🍉', '🍉'],
    payout: 10,
    ways: 512,
    probability: '1 in 64.0',
    rtpShare: '15.63%',
    name: 'Three Melons'
  },
  {
    pattern: '🍒 🍒 🍒',
    symbols: ['🍒', '🍒', '🍒'],
    payout: 6,
    ways: 1331,
    probability: '1 in 24.6',
    rtpShare: '24.37%',
    name: 'Three Cherries'
  },
  {
    pattern: 'Any 2 🍒',
    symbols: ['🍒', '🍒', '*'],
    payout: 1,
    ways: 7623,
    probability: '1 in 4.3',
    rtpShare: '23.26%',
    name: 'Two Cherries (Any position)'
  }
];

export const ALLOWED_BETS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000];

/**
 * Deterministic number formatter for coins.
 * Guarantees identical output on both SSR (Server) and Client (Hydration).
 * Prevents Next.js locale hydration mismatch errors.
 */
export function formatCoins(num) {
  if (num === null || num === undefined || isNaN(Number(num))) return '0';
  const parts = Number(num).toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}

/**
 * Cryptographically Secure Pseudo-Random Number Generator (CSPRNG)
 * Spec Section 4: "Use a cryptographically secure RNG... Never Math.random()"
 */
export function csprngUniform(min, max) {
  const range = max - min + 1;
  const maxSafe = Math.floor(0xffffffff / range) * range;
  const buffer = new Uint32Array(1);

  while (true) {
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(buffer);
    } else {
      // Fallback for Node/server execution
      const crypto = require('crypto');
      buffer[0] = crypto.randomBytes(4).readUInt32BE(0);
    }
    if (buffer[0] < maxSafe) {
      return min + (buffer[0] % range);
    }
  }
}

/**
 * Generate Spin ID formatted as #8F2A-91C
 */
export function generateSpinId() {
  const chars = '0123456789ABCDEF';
  let hex = '';
  for (let i = 0; i < 7; i++) {
    hex += chars[csprngUniform(0, 15)];
  }
  return `#${hex.slice(0, 4)}-${hex.slice(4)}`;
}

/**
 * Core Algorithm: Evaluate 3 reel stops according to spec (Page 4)
 * @param {number[]} stops - Array of 3 stop indices [0..31]
 * @returns {{ line: string[], multiplier: number, isWin: boolean, winPattern: string }}
 */
export function evaluateSpin(stops) {
  const line = [
    REEL_STRIP[stops[0]],
    REEL_STRIP[stops[1]],
    REEL_STRIP[stops[2]]
  ];

  let multiplier = 0;
  let winPattern = 'No Win';

  // Three of a kind check
  if (line[0] === line[1] && line[1] === line[2]) {
    const sym = line[0];
    if (sym === SYMBOLS.SEVEN) {
      multiplier = 1000;
      winPattern = '7 7 7 (1000×)';
    } else if (sym === SYMBOLS.DIAMOND) {
      multiplier = 150;
      winPattern = '◆ ◆ ◆ (150×)';
    } else if (sym === SYMBOLS.BAR) {
      multiplier = 50;
      winPattern = 'BAR BAR BAR (50×)';
    } else if (sym === SYMBOLS.BELL) {
      multiplier = 23;
      winPattern = '🔔 🔔 🔔 (23×)';
    } else if (sym === SYMBOLS.MELON) {
      multiplier = 10;
      winPattern = '🍉 🍉 🍉 (10×)';
    } else if (sym === SYMBOLS.CHERRY) {
      multiplier = 6;
      winPattern = '🍒 🍒 🍒 (6×)';
    }
  } else {
    // Exactly two cherries check
    const cherryCount = line.filter(s => s === SYMBOLS.CHERRY).length;
    if (cherryCount === 2) {
      multiplier = 1;
      winPattern = 'Any 2 🍒 (1×)';
    }
  }

  return {
    line,
    multiplier,
    isWin: multiplier > 0,
    winPattern
  };
}

/**
 * Execute a complete spin cycle
 */
export function executeSpin(bet) {
  const spinId = generateSpinId();
  // 3 unbiased independent CSPRNG picks in range [0..31]
  const stops = [
    csprngUniform(0, 31),
    csprngUniform(0, 31),
    csprngUniform(0, 31)
  ];

  const { line, multiplier, isWin, winPattern } = evaluateSpin(stops);
  const win = bet * multiplier;

  return {
    spinId,
    timestamp: new Date().toISOString(),
    bet,
    stops,
    line,
    multiplier,
    win,
    isWin,
    winPattern,
    gameVersion: '1.0.0',
    rngVersion: 'CSPRNG-RFC4086'
  };
}

/**
 * Bankroll Reserve Formula (Page 6 of Specification):
 * Reserve >= (max_bet * 1000) + 3 * sigma * max_bet * sqrt(daily_spins) + player_balances
 */
export function calculateBankrollReserve(maxBet = 5000, dailySpins = 20000, playerBalances = 245500) {
  const sigma = REEL_CONFIG.VOLATILITY; // 6.8365
  const maxWinReserve = maxBet * 1000;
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
 * Monte Carlo RNG verification QA test (Page 12 of Specification)
 * Runs N spins and tests measured RTP against 95% confidence interval
 */
export function runRtpSimulation(numSpins = 10000, bet = 100) {
  let totalBet = 0;
  let totalWon = 0;
  let winCount = 0;

  for (let i = 0; i < numSpins; i++) {
    const stops = [
      csprngUniform(0, 31),
      csprngUniform(0, 31),
      csprngUniform(0, 31)
    ];
    const { multiplier } = evaluateSpin(stops);
    totalBet += bet;
    const win = bet * multiplier;
    totalWon += win;
    if (win > 0) winCount++;
  }

  const measuredRtp = (totalWon / totalBet) * 100;
  const measuredHitRate = (winCount / numSpins) * 100;
  const marginOfError = (1.96 * REEL_CONFIG.VOLATILITY / Math.sqrt(numSpins)) * 100;
  const minExpectedRtp = 94.90 - marginOfError;
  const maxExpectedRtp = 94.90 + marginOfError;
  const passed = measuredRtp >= minExpectedRtp && measuredRtp <= maxExpectedRtp;

  return {
    numSpins,
    totalBet,
    totalWon,
    measuredRtp: measuredRtp.toFixed(2),
    measuredHitRate: measuredHitRate.toFixed(2),
    theoreticalRtp: 94.90,
    marginOfError: marginOfError.toFixed(2),
    minExpectedRtp: minExpectedRtp.toFixed(2),
    maxExpectedRtp: maxExpectedRtp.toFixed(2),
    passed
  };
}
