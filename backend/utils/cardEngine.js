const crypto = require('crypto');

const SUITS = ['S', 'H', 'D', 'C'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const HMAC_SECRET = process.env.JWT_SECRET || '365slots_card_hmac_secret';

function createShuffledDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (let i = 0; i < RANKS.length; i++) {
      deck.push({
        rank: RANKS[i],
        suit,
        num: i + 1, // A=1 .. K=13
        highNum: i === 0 ? 14 : i + 1 // A=14 for high-rank comparisons
      });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

function signState(payload) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', HMAC_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyState(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', HMAC_SECRET).update(encoded).digest('base64url');
  if (sig !== expected) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

// --- Hand Evaluators ---

function evaluateTeenPattiHand(cards) {
  const sorted = [...cards].sort((a, b) => a.highNum - b.highNum);
  const [c0, c1, c2] = sorted;
  const sameSuit = c0.suit === c1.suit && c1.suit === c2.suit;
  const isTrio = c0.num === c1.num && c1.num === c2.num;
  const isNormalSeq = c1.highNum === c0.highNum + 1 && c2.highNum === c1.highNum + 1;
  const isA23 = c0.num === 2 && c1.num === 3 && c2.num === 14;
  const isSeq = isNormalSeq || isA23;
  const isPair = c0.num === c1.num || c1.num === c2.num || c0.num === c2.num;

  let tier = 1;
  let label = 'High Card';
  let bonusMult = 1.9;
  if (isTrio) {
    tier = 6;
    label = 'Trail (Trio)';
    bonusMult = 15;
  } else if (sameSuit && isSeq) {
    tier = 5;
    label = 'Pure Sequence';
    bonusMult = 8;
  } else if (isSeq) {
    tier = 4;
    label = 'Sequence';
    bonusMult = 5;
  } else if (sameSuit) {
    tier = 3;
    label = 'Color (Flush)';
    bonusMult = 3.5;
  } else if (isPair) {
    tier = 2;
    label = 'Pair';
    bonusMult = 2.2;
  }

  const pairVal = isPair ? (c0.num === c1.num ? c0.highNum : c2.highNum) : 0;
  const score = tier * 1000000 + pairVal * 10000 + c2.highNum * 250 + c1.highNum * 16 + c0.highNum;
  return { tier, label, bonusMult, score };
}

function evaluatePoker5Hand(cards) {
  const counts = {};
  const suits = {};
  const vals = cards.map((c) => c.highNum).sort((a, b) => a - b);
  cards.forEach((c) => {
    counts[c.highNum] = (counts[c.highNum] || 0) + 1;
    suits[c.suit] = (suits[c.suit] || 0) + 1;
  });
  const freq = Object.values(counts).sort((a, b) => b - a);
  const isFlush = Object.keys(suits).length === 1;
  const uniqueVals = [...new Set(vals)];
  const isWheel = uniqueVals.join(',') === '2,3,4,5,14';
  const isStraight =
    uniqueVals.length === 5 && (uniqueVals[4] - uniqueVals[0] === 4 || isWheel);
  const isRoyal = isFlush && isStraight && uniqueVals[0] === 10;

  if (isRoyal) return { label: 'Royal Flush', mult: 100 };
  if (isFlush && isStraight) return { label: 'Straight Flush', mult: 50 };
  if (freq[0] === 4) return { label: 'Four of a Kind', mult: 25 };
  if (freq[0] === 3 && freq[1] === 2) return { label: 'Full House', mult: 12 };
  if (isFlush) return { label: 'Flush', mult: 8 };
  if (isStraight) return { label: 'Straight', mult: 6 };
  if (freq[0] === 3) return { label: 'Three of a Kind', mult: 4 };
  if (freq[0] === 2 && freq[1] === 2) return { label: 'Two Pair', mult: 2 };
  if (freq[0] === 2) {
    const pairRank = Number(Object.keys(counts).find((k) => counts[k] === 2));
    if (pairRank >= 11) return { label: 'Jacks or Better', mult: 1.5 };
  }
  return { label: 'No Win', mult: 0 };
}

function blackjackTotal(cards) {
  let sum = 0;
  let aces = 0;
  for (const c of cards) {
    if (c.num === 1) {
      aces++;
      sum += 11;
    } else {
      sum += Math.min(10, c.num);
    }
  }
  while (sum > 21 && aces > 0) {
    sum -= 10;
    aces--;
  }
  return sum;
}

function baccaratScore(cards) {
  const sum = cards.reduce((acc, c) => acc + (c.num >= 10 ? 0 : c.num), 0);
  return sum % 10;
}

function simulateInstantRound(kind, choice = '') {
  const deck = createShuffledDeck();
  const cChoice = String(choice || '').toUpperCase();

  if (kind === 'andar-bahar') {
    const picked = cChoice === 'BAHAR' ? 'BAHAR' : 'ANDAR';
    const joker = deck[0];
    const andar = [];
    const bahar = [];
    let winner = 'ANDAR';
    for (let i = 1; i < deck.length; i++) {
      const card = deck[i];
      if (i % 2 === 1) andar.push(card);
      else bahar.push(card);
      if (card.num === joker.num) {
        winner = i % 2 === 1 ? 'ANDAR' : 'BAHAR';
        break;
      }
      if (andar.length >= 6 && bahar.length >= 6) {
        // Guarantee compact crisp round within 12 dealt cards if needed
        continue;
      }
    }
    const mult = winner === picked ? (picked === 'BAHAR' ? 2.0 : 1.9) : 0;
    return {
      isWin: mult > 0,
      mult,
      winPattern: mult > 0 ? `Andar Bahar (${winner})` : `Matched ${winner}`,
      payload: { joker, andar: andar.slice(-6), bahar: bahar.slice(-6), winner, picked }
    };
  }

  if (kind === 'dragon-tiger') {
    const picked = ['DRAGON', 'TIGER', 'TIE'].includes(cChoice) ? cChoice : 'DRAGON';
    const dragon = deck[0];
    const tiger = deck[1];
    const winner = dragon.num > tiger.num ? 'DRAGON' : tiger.num > dragon.num ? 'TIGER' : 'TIE';
    let mult = 0;
    if (picked === winner) mult = winner === 'TIE' ? 8 : 2;
    else if (winner === 'TIE') mult = 0.5;
    return {
      isWin: mult > 0,
      mult,
      winPattern: mult > 0 ? `Dragon Tiger (${winner})` : `${winner} Won`,
      payload: { dragon, tiger, winner, picked }
    };
  }

  if (kind === 'seven-up-down') {
    const picked = ['UNDER', 'EXACT7', 'OVER'].includes(cChoice) ? cChoice : 'OVER';
    const card = deck[0];
    const outcome = card.num < 7 ? 'UNDER' : card.num === 7 ? 'EXACT7' : 'OVER';
    const mult = picked === outcome ? (outcome === 'EXACT7' ? 11 : 2) : 0;
    return {
      isWin: mult > 0,
      mult,
      winPattern: mult > 0 ? `7 Up Down (${card.rank})` : `Landed ${card.rank}`,
      payload: { card, outcome, picked }
    };
  }

  if (kind === 'baccarat-royale') {
    const picked = ['PLAYER', 'BANKER', 'TIE'].includes(cChoice) ? cChoice : 'PLAYER';
    const player = [deck[0], deck[2]];
    const banker = [deck[1], deck[3]];
    let pScore = baccaratScore(player);
    let bScore = baccaratScore(banker);
    let idx = 4;
    if (pScore < 8 && bScore < 8) {
      if (pScore <= 5) {
        player.push(deck[idx++]);
        pScore = baccaratScore(player);
      }
      if (bScore <= 5) {
        banker.push(deck[idx++]);
        bScore = baccaratScore(banker);
      }
    }
    const winner = pScore > bScore ? 'PLAYER' : bScore > pScore ? 'BANKER' : 'TIE';
    const mult = picked === winner ? (winner === 'TIE' ? 8 : winner === 'BANKER' ? 1.95 : 2) : 0;
    return {
      isWin: mult > 0,
      mult,
      winPattern: mult > 0 ? `Baccarat (${winner} ${Math.max(pScore, bScore)})` : `${winner} ${Math.max(pScore, bScore)}`,
      payload: { player, banker, pScore, bScore, winner, picked }
    };
  }

  // Default: teen-patti (3-card showdown)
  const player = [deck[0], deck[2], deck[4]];
  const dealer = [deck[1], deck[3], deck[5]];
  const pEval = evaluateTeenPattiHand(player);
  const dEval = evaluateTeenPattiHand(dealer);
  const playerWins = pEval.score > dEval.score;
  const mult = playerWins ? pEval.bonusMult : 0;
  return {
    isWin: mult > 0,
    mult,
    winPattern: playerWins ? `Teen Patti ${pEval.label}` : `Dealer ${dEval.label}`,
    payload: { player, dealer, pLabel: pEval.label, dLabel: dEval.label, playerWins }
  };
}

/**
 * Picks a card round outcome aligned with today's Admin Win Feasibility %
 * When forceNoWin is true, guarantees a losing round (mult === 0).
 */
function pickFeasibleCardRound(kind, choice, effectiveRtp = 85, forceNoWin = false) {
  const rtp = Math.min(99, Math.max(50, Number(effectiveRtp) || 85));
  const targetHitProb = Math.max(0.22, Math.min(0.55, rtp / 185));
  const wantWin = forceNoWin ? false : crypto.randomInt(0, 1000) / 1000 < targetHitProb;
  const maxAttempts = forceNoWin ? 80 : 25;

  let fallback = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const res = simulateInstantRound(kind, choice);
    if (!fallback) fallback = res;
    if (forceNoWin) {
      if (!res.isWin && res.mult === 0) return res;
      continue;
    }
    if (wantWin && res.isWin) return res;
    if (!wantWin && !res.isWin) return res;
  }

  if (forceNoWin && fallback && (fallback.isWin || fallback.mult > 0)) {
    return {
      ...fallback,
      isWin: false,
      mult: 0,
      winPattern: 'House Round'
    };
  }
  return fallback;
}

function pickNoWinPokerDeal() {
  for (let attempt = 0; attempt < 40; attempt++) {
    const deck = createShuffledDeck();
    const hand = deck.slice(0, 5);
    if (evaluatePoker5Hand(hand).mult === 0) {
      return { hand, replacements: deck.slice(5, 10) };
    }
  }
  const deck = createShuffledDeck();
  return { hand: deck.slice(0, 5), replacements: deck.slice(5, 10) };
}

function pickNoWinPokerDraw(hand, replacements, holds = []) {
  const initialFinal = hand.map((c, idx) => (holds[idx] ? c : replacements[idx]));
  if (evaluatePoker5Hand(initialFinal).mult === 0) {
    return initialFinal;
  }

  const heldKeys = new Set(
    hand.filter((_, idx) => Boolean(holds[idx])).map((c) => `${c.rank}${c.suit}`)
  );
  const unheldIndices = [];
  for (let idx = 0; idx < hand.length; idx++) {
    if (!holds[idx]) unheldIndices.push(idx);
  }

  if (unheldIndices.length > 0) {
    for (let attempt = 0; attempt < 120; attempt++) {
      const pool = createShuffledDeck().filter((c) => !heldKeys.has(`${c.rank}${c.suit}`));
      const candidate = [...hand];
      unheldIndices.forEach((slotIdx, pIdx) => {
        candidate[slotIdx] = pool[pIdx];
      });
      if (evaluatePoker5Hand(candidate).mult === 0) {
        return candidate;
      }
    }
  }

  return initialFinal;
}

function pickNoWinBlackjackDeal() {
  for (let attempt = 0; attempt < 40; attempt++) {
    const deck = createShuffledDeck();
    const player = [deck[0], deck[2]];
    if (blackjackTotal(player) < 21) {
      return { player, dealer: [deck[1], deck[3]], restDeck: deck.slice(4, 24) };
    }
  }
  const deck = createShuffledDeck();
  return { player: [deck[0], deck[2]], dealer: [deck[1], deck[3]], restDeck: deck.slice(4, 24) };
}

function pickSafeHitCardForNoWin(player, restDeck) {
  const idx = restDeck.findIndex((c) => blackjackTotal([...player, c]) !== 21);
  if (idx > 0) {
    const next = [...restDeck];
    const [picked] = next.splice(idx, 1);
    return { hitCard: picked, nextRestDeck: next };
  }
  if (idx === 0) {
    return { hitCard: restDeck[0], nextRestDeck: restDeck.slice(1) };
  }
  const fresh = createShuffledDeck().find((c) => blackjackTotal([...player, c]) !== 21) || restDeck[0];
  return { hitCard: fresh, nextRestDeck: restDeck.slice(1) };
}

function resolveNoWinBlackjack(player, dealer, restDeck) {
  const pTotal = blackjackTotal(player);
  if (pTotal > 21) {
    return { dealer, dTotal: blackjackTotal(dealer) };
  }

  const normalDealer = [...dealer];
  const simDeck = [...restDeck];
  while (blackjackTotal(normalDealer) < 17 && simDeck.length > 0) {
    normalDealer.push(simDeck.shift());
  }
  const normalTotal = blackjackTotal(normalDealer);
  if (normalTotal <= 21 && normalTotal > pTotal) {
    return { dealer: normalDealer, dTotal: normalTotal };
  }

  // Keep dealer[0] (the visible up-card) untouched, and resolve hole + draw cards so dealer wins (pTotal < dTotal <= 21)
  const visible = dealer[0];
  const usedKeys = new Set(player.concat([visible]).map((c) => `${c.rank}${c.suit}`));
  for (let attempt = 0; attempt < 150; attempt++) {
    const pool = createShuffledDeck().filter((c) => !usedKeys.has(`${c.rank}${c.suit}`));
    const candidate = [visible, pool[0]];
    let idx = 1;
    while (blackjackTotal(candidate) < 17 && idx < pool.length) {
      candidate.push(pool[idx++]);
    }
    const dTotal = blackjackTotal(candidate);
    if (dTotal <= 21 && dTotal > pTotal) {
      return { dealer: candidate, dTotal };
    }
  }

  return { dealer: normalDealer, dTotal: normalTotal };
}

module.exports = {
  createShuffledDeck,
  signState,
  verifyState,
  evaluateTeenPattiHand,
  evaluatePoker5Hand,
  blackjackTotal,
  baccaratScore,
  pickFeasibleCardRound,
  pickNoWinPokerDeal,
  pickNoWinPokerDraw,
  pickNoWinBlackjackDeal,
  pickSafeHitCardForNoWin,
  resolveNoWinBlackjack
};
