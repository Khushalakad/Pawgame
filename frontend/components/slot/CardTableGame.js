'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useSlotGame } from '@/context/SlotGameContext';
import { formatCoins } from '@/lib/slotMath';
import { getGameById } from '@/lib/gamesCatalog';
import {
  createDeckClient,
  evaluatePoker5Client,
  blackjackTotalClient,
  playFeasibleCardClient,
  pickNoWinPokerDealClient,
  pickNoWinPokerDrawClient,
  pickNoWinBlackjackDealClient,
  pickSafeHitCardForNoWinClient,
  resolveNoWinBlackjackClient
} from '@/lib/cardEngineClient';
import { pinataAudio } from './PinataAudio';
import { slotAudio } from '@/lib/slotAudio';
import GameTopMandirScene from './GameTopMandirScene';
import QuickSwitchGamesOverlay from './QuickSwitchGamesOverlay';
import GameTabs from './GameTabs';

const SUIT_META = {
  S: { symbol: '♠', color: 'text-slate-900' },
  H: { symbol: '♥', color: 'text-rose-600' },
  D: { symbol: '♦', color: 'text-rose-600' },
  C: { symbol: '♣', color: 'text-slate-900' }
};

function PlayingCard({ card = null, faceDown = false, held = false, highlight = false, size = 'md', onClick = null }) {
  const sizeClass =
    size === 'lg'
      ? 'w-20 h-28 sm:w-24 sm:h-34'
      : size === 'sm'
      ? 'w-12 h-16 sm:w-14 sm:h-20'
      : 'w-14 h-20 sm:w-16 sm:h-24';

  const suit = card ? SUIT_META[card.suit] || SUIT_META.S : SUIT_META.S;

  return (
    <button
      type="button"
      onClick={onClick || undefined}
      disabled={!onClick}
      className={`relative ${sizeClass} rounded-xl transition-all duration-300 select-none ${
        onClick ? 'cursor-pointer hover:-translate-y-1 active:scale-95' : 'cursor-default'
      } ${highlight ? 'ring-2 ring-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.85)] scale-105' : 'shadow-[0_6px_16px_rgba(0,0,0,0.65)]'}`}
    >
      {faceDown || !card ? (
        <div className="h-full w-full rounded-xl border-2 border-amber-300/80 bg-gradient-to-br from-rose-900 via-red-950 to-slate-950 p-1 flex items-center justify-center">
          <div className="h-full w-full rounded-lg border border-amber-300/50 bg-[radial-gradient(circle,rgba(251,191,36,0.22)_1px,transparent_1px)] bg-[length:6px_6px] flex flex-col items-center justify-center">
            <span className="text-xs sm:text-sm font-serif font-black text-amber-300">365</span>
            <span className="text-[7px] font-mono font-bold text-amber-200/80 uppercase">SLOTS</span>
          </div>
        </div>
      ) : (
        <div className="h-full w-full rounded-xl border-2 border-amber-200/90 bg-gradient-to-b from-white via-amber-50 to-slate-100 p-1 sm:p-1.5 flex flex-col justify-between text-left">
          <div className={`leading-none font-serif font-black ${suit.color} ${size === 'sm' ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
            <div>{card.rank}</div>
            <div>{suit.symbol}</div>
          </div>
          <div className={`self-center leading-none ${suit.color} ${size === 'lg' ? 'text-3xl sm:text-4xl' : size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl'}`}>
            {suit.symbol}
          </div>
          <div className={`self-end rotate-180 leading-none font-serif font-black ${suit.color} ${size === 'sm' ? 'text-[10px]' : 'text-xs sm:text-sm'}`}>
            <div>{card.rank}</div>
          </div>
        </div>
      )}

      {held && (
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-mono font-black text-slate-950 shadow">
          HOLD
        </span>
      )}
    </button>
  );
}

const DEFAULT_CHOICES = {
  'andar-bahar': 'ANDAR',
  'dragon-tiger': 'DRAGON',
  'seven-up-down': 'OVER',
  'baccarat-royale': 'PLAYER'
};

export default function CardTableGame() {
  const { user } = useAuth();
  const {
    activeGameId,
    balance,
    bet,
    allowedBets,
    changeBet,
    adjustBalance,
    processBetHouseSplit,
    recordSpinPayout,
    recordPinataSpin,
    executeServerCardPlay,
    applyServerSpinResult,
    dailyFeasibility,
    isNoWinToday,
    closeGame,
    openGame,
    soundMuted,
    toggleSound,
    setActiveModal
  } = useSlotGame();

  const currentGame = getGameById(activeGameId);
  const kind = currentGame.cardGameKind || 'teen-patti';
  const cardTheme = currentGame.theme?.card || {};
  const innerTheme = currentGame.theme?.inner || {};
  const accentHex = cardTheme.borderHex || '#fbbf24';

  const [choice, setChoice] = useState(DEFAULT_CHOICES[kind] || '');
  const [isDealing, setIsDealing] = useState(false);
  const [roundState, setRoundState] = useState(null); // phase/cards/outcome
  const [pokerHolds, setPokerHolds] = useState([false, false, false, false, false]);
  const [lastWin, setLastWin] = useState(0);
  const [bannerMsg, setBannerMsg] = useState('Place your bet & tap DEAL');
  const [showQuickGrid, setShowQuickGrid] = useState(false);
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [showStatsDrawer, setShowStatsDrawer] = useState(false);
  const [showQuickBets, setShowQuickBets] = useState(false);

  const localHandRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setChoice(DEFAULT_CHOICES[kind] || '');
      setRoundState(null);
      setPokerHolds([false, false, false, false, false]);
      setLastWin(0);
      setBannerMsg('Place your bet & tap DEAL');
      localHandRef.current = null;
    }, 0);
    return () => clearTimeout(t);
  }, [activeGameId, kind]);

  const selectQuickBet = (targetAmt) => {
    if (isDealing || !Array.isArray(allowedBets)) return;
    let curIdx = allowedBets.indexOf(bet);
    if (curIdx === -1) {
      curIdx = allowedBets.reduce(
        (bestIdx, amt, idx) => (Math.abs(amt - bet) < Math.abs(allowedBets[bestIdx] - bet) ? idx : bestIdx),
        0
      );
    }
    const nextIdx = allowedBets.indexOf(targetAmt);
    if (nextIdx >= 0 && curIdx !== nextIdx) changeBet(nextIdx - curIdx);
  };

  const settleOfflineRound = ({ betUsed, winAmount, mult, line, winPattern }) => {
    adjustBalance(-betUsed);
    processBetHouseSplit(betUsed);
    if (winAmount > 0) {
      adjustBalance(winAmount);
      recordSpinPayout(winAmount);
    }
    const balAfter = Math.max(0, balance - betUsed + winAmount);
    recordPinataSpin({
      betAmount: betUsed,
      winAmount,
      multiplier: mult || 1,
      stops: [],
      line,
      balanceAfter: balAfter,
      winPattern,
      gameName: currentGame.displayName,
      tableCode: currentGame.tableCode
    });
  };

  const handleAction = async (action = 'play') => {
    if (!user) {
      setActiveModal('auth_prompt');
      return;
    }
    if (isDealing) return;

    const needsBetCheck = action === 'play' || action === 'deal';
    if (needsBetCheck && balance < bet) {
      setBannerMsg('Insufficient balance — deposit in Wallet');
      setActiveModal('wallet');
      return;
    }
    if (action === 'double' && balance < (roundState?.betUsed || bet) * 2) {
      setBannerMsg('Not enough coins to Double Down');
      return;
    }

    setIsDealing(true);
    pinataAudio.playSpin();

    const serverRes = await executeServerCardPlay({
      betAmount: bet,
      gameId: currentGame.id,
      tableCode: currentGame.tableCode,
      action,
      choice,
      holds: pokerHolds,
      handToken: roundState?.handToken || null
    });

    if (serverRes) {
      if (serverRes.phase === 'settled') {
        pinataAudio.playStop();
        if ((serverRes.winAmount || 0) > 0) {
          pinataAudio.playWin();
          slotAudio.playWinSound(serverRes.multiplier || 2);
          setLastWin(serverRes.winAmount);
          setBannerMsg(`${serverRes.handLabel || serverRes.outcomeLabel || serverRes.winPattern} (+${formatCoins(serverRes.winAmount)})`);
        } else {
          setLastWin(0);
          setBannerMsg(serverRes.handLabel || serverRes.outcomeLabel || serverRes.winPattern || 'Try Next Hand');
        }
        applyServerSpinResult(serverRes, serverRes.betUsed || bet, false);
        setRoundState(serverRes);
      } else {
        pinataAudio.playStop();
        setRoundState(serverRes);
        setPokerHolds([false, false, false, false, false]);
        setBannerMsg(
          kind === 'poker-kingdom'
            ? 'Tap cards to HOLD, then press DRAW'
            : `Your Total: ${serverRes.pTotal} — HIT, STAND or DOUBLE`
        );
      }
      setIsDealing(false);
      return;
    }

    // Offline / mock-token fallback
    await new Promise((r) => setTimeout(r, 320));
    pinataAudio.playStop();

    if (kind === 'poker-kingdom' && action === 'deal') {
      let hand;
      let replacements;
      if (isNoWinToday) {
        const picked = pickNoWinPokerDealClient();
        hand = picked.hand;
        replacements = picked.replacements;
      } else {
        const deck = createDeckClient();
        hand = deck.slice(0, 5);
        replacements = deck.slice(5, 10);
      }
      localHandRef.current = { bet, hand, replacements };
      setPokerHolds([false, false, false, false, false]);
      setRoundState({ phase: 'hold', hand });
      setBannerMsg('Tap cards to HOLD, then press DRAW');
      setIsDealing(false);
      return;
    }

    if (kind === 'poker-kingdom' && action === 'draw') {
      const st = localHandRef.current;
      const finalHand = isNoWinToday
        ? pickNoWinPokerDrawClient(st.hand, st.replacements, pokerHolds)
        : st.hand.map((c, i) => (pokerHolds[i] ? c : st.replacements[i]));
      const evalRes = evaluatePoker5Client(finalHand);
      const winAmount = !isNoWinToday && evalRes.mult > 0 ? Math.round(st.bet * evalRes.mult) : 0;
      const handLabel = winAmount > 0 ? evalRes.label : 'No Win';
      settleOfflineRound({
        betUsed: st.bet,
        winAmount,
        mult: isNoWinToday ? 1 : evalRes.mult || 1,
        line: finalHand.map((c) => `${c.rank}${c.suit}`),
        winPattern: winAmount > 0 ? `Poker ${evalRes.label}` : 'No Win'
      });
      setLastWin(winAmount);
      if (winAmount > 0) pinataAudio.playWin();
      setRoundState({ phase: 'settled', finalHand, handLabel, winAmount });
      setBannerMsg(winAmount > 0 ? `${evalRes.label} (+${formatCoins(winAmount)})` : 'No Win — Deal Again');
      setIsDealing(false);
      return;
    }

    if (kind === 'blackjack-21' && action === 'deal') {
      let player;
      let dealer;
      let restDeck;
      if (isNoWinToday) {
        const picked = pickNoWinBlackjackDealClient();
        player = picked.player;
        dealer = picked.dealer;
        restDeck = picked.restDeck;
      } else {
        const deck = createDeckClient();
        player = [deck[0], deck[2]];
        dealer = [deck[1], deck[3]];
        restDeck = deck.slice(4, 20);
      }
      const pTotal = blackjackTotalClient(player);
      if (!isNoWinToday && pTotal === 21) {
        const dTotal = blackjackTotalClient(dealer);
        const mult = dTotal === 21 ? 1 : 2.5;
        const winAmount = Math.round(bet * mult);
        settleOfflineRound({
          betUsed: bet,
          winAmount,
          mult,
          line: player.map((c) => `${c.rank}${c.suit}`),
          winPattern: dTotal === 21 ? 'Push 21' : 'Blackjack 21!'
        });
        setLastWin(winAmount);
        pinataAudio.playWin();
        setRoundState({ phase: 'settled', player, dealer, pTotal, dTotal, winAmount, outcomeLabel: 'Blackjack 21!' });
        setBannerMsg(`Blackjack 21! (+${formatCoins(winAmount)})`);
      } else {
        localHandRef.current = { bet, player, dealer, restDeck };
        setRoundState({ phase: 'playing', player, dealerVisible: [dealer[0]], pTotal, betUsed: bet });
        setBannerMsg(`Your Total: ${pTotal} — HIT, STAND or DOUBLE`);
      }
      setIsDealing(false);
      return;
    }

    if (kind === 'blackjack-21' && ['hit', 'stand', 'double'].includes(action)) {
      const st = localHandRef.current;
      const player = [...st.player];
      let dealer = [...st.dealer];
      let restDeck = [...st.restDeck];
      let activeBet = st.bet;

      if (action === 'hit' || action === 'double') {
        if (action === 'double') activeBet *= 2;
        if (isNoWinToday) {
          const safe = pickSafeHitCardForNoWinClient(player, restDeck);
          player.push(safe.hitCard);
          restDeck = safe.nextRestDeck;
        } else {
          player.push(restDeck.shift());
        }
        const pTotal = blackjackTotalClient(player);
        if (action === 'hit' && pTotal < 21) {
          localHandRef.current = { ...st, bet: activeBet, player, restDeck };
          setRoundState({ phase: 'playing', player, dealerVisible: [dealer[0]], pTotal, betUsed: activeBet });
          setBannerMsg(`Your Total: ${pTotal} — HIT or STAND`);
          setIsDealing(false);
          return;
        }
      }

      const pTotal = blackjackTotalClient(player);
      let dTotal = blackjackTotalClient(dealer);
      if (isNoWinToday) {
        const resolved = resolveNoWinBlackjackClient(player, dealer, restDeck);
        dealer = resolved.dealer;
        dTotal = resolved.dTotal;
      } else if (pTotal <= 21) {
        while (dTotal < 17 && restDeck.length > 0) {
          dealer.push(restDeck.shift());
          dTotal = blackjackTotalClient(dealer);
        }
      }
      let mult = 0;
      let outcomeLabel = 'Dealer Wins';
      if (pTotal > 21) outcomeLabel = `Bust (${pTotal})`;
      else if (isNoWinToday) {
        mult = 0;
        outcomeLabel = `Dealer ${dTotal} vs ${pTotal}`;
      } else if (dTotal > 21 || pTotal > dTotal) {
        mult = 2;
        outcomeLabel = dTotal > 21 ? `Dealer Bust! You Win` : `You Win (${pTotal} vs ${dTotal})`;
      } else if (pTotal === dTotal) {
        mult = 1;
        outcomeLabel = `Push (${pTotal})`;
      }
      const winAmount = !isNoWinToday && mult > 0 ? Math.round(activeBet * mult) : 0;
      settleOfflineRound({
        betUsed: activeBet,
        winAmount,
        mult: mult || 1,
        line: player.map((c) => `${c.rank}${c.suit}`),
        winPattern: outcomeLabel
      });
      setLastWin(winAmount);
      if (winAmount > 0) pinataAudio.playWin();
      setRoundState({ phase: 'settled', player, dealer, pTotal, dTotal, outcomeLabel, winAmount });
      setBannerMsg(winAmount > 0 ? `${outcomeLabel} (+${formatCoins(winAmount)})` : outcomeLabel);
      setIsDealing(false);
      return;
    }

    // Instant card games fallback
    const round = playFeasibleCardClient(kind, choice, dailyFeasibility?.effectiveRtp, isNoWinToday);
    const winAmount = !isNoWinToday && round.mult > 0 ? Math.round(bet * round.mult) : 0;
    settleOfflineRound({
      betUsed: bet,
      winAmount,
      mult: round.mult || 1,
      line: [round.winPattern],
      winPattern: round.winPattern
    });
    setLastWin(winAmount);
    if (winAmount > 0) {
      pinataAudio.playWin();
      slotAudio.playWinSound(round.mult || 2);
    }
    setRoundState({ phase: 'settled', kind, payload: round.payload, winAmount, winPattern: round.winPattern });
    setBannerMsg(winAmount > 0 ? `${round.winPattern} (+${formatCoins(winAmount)})` : round.winPattern);
    setIsDealing(false);
  };

  const inActiveTwoStep =
    (kind === 'poker-kingdom' && roundState?.phase === 'hold') ||
    (kind === 'blackjack-21' && roundState?.phase === 'playing');

  const payload = roundState?.payload || {};

  return (
    <div
      id="machine"
      style={{
        background: innerTheme.cabinetInnerCss || undefined,
        borderColor: accentHex
      }}
      className="relative flex flex-col justify-between w-full max-w-[480px] sm:max-w-[540px] md:max-w-[600px] min-h-[100dvh] sm:min-h-[840px] sm:max-h-[940px] sm:rounded-[28px] border-0 sm:border-2 bg-gradient-to-b from-[#073a2b] via-[#04241a] to-[#02140e] shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden select-none font-sans"
    >
      {/* 1. TOP HUD BAR */}
      <div className="relative z-30 flex items-center justify-between gap-2 px-3 py-2.5 bg-black/60 border-b border-white/20 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShowMenuDropdown(false);
              setShowQuickGrid(true);
            }}
            style={{ borderColor: accentHex }}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border bg-black/65 text-amber-200 hover:brightness-115 cursor-pointer"
            aria-label="Quick Switch Games"
          >
            <span className="grid grid-cols-2 gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
              <span className="h-2 w-2 rounded-[2px] bg-amber-300" />
            </span>
          </button>
          <button
            type="button"
            onClick={closeGame}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-emerald-400/55 bg-[#16382b] text-base sm:text-lg hover:brightness-115 cursor-pointer"
            aria-label="Back to Lobby"
          >
            🏠
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveModal('wallet')}
          style={{ borderColor: accentHex }}
          className="flex items-center gap-2 rounded-full border bg-black/80 px-3 py-1 sm:px-3.5 sm:py-1.5 shadow-inner cursor-pointer"
        >
          <span className="text-base sm:text-lg">🪙</span>
          <span suppressHydrationWarning className="font-mono font-black text-sm sm:text-base text-amber-200">
            {formatCoins(balance)}
          </span>
          <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-lime-400 text-xs sm:text-sm font-black text-slate-950 leading-none">
            +
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-base sm:text-lg text-slate-100 cursor-pointer"
            aria-label="Toggle Sound"
          >
            {soundMuted ? '🔇' : '🔊'}
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('paytable')}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/20 bg-black/55 text-sm sm:text-base font-mono font-black text-amber-300 cursor-pointer"
            aria-label="Paytable and Rules"
          >
            ?
          </button>
          <button
            type="button"
            onClick={() => setShowMenuDropdown((prev) => !prev)}
            style={{ borderColor: accentHex }}
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border bg-black/65 text-base sm:text-lg font-black text-amber-200 cursor-pointer"
            aria-label="Game Menu"
          >
            ≡
          </button>
        </div>

        {showMenuDropdown && (
          <div className="absolute right-3 top-12 z-50 w-44 rounded-xl border border-amber-400/60 bg-[#06241b]/95 p-1.5 shadow-2xl backdrop-blur-xl text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                setShowStatsDrawer(true);
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-emerald-100 hover:bg-emerald-800/60 cursor-pointer"
            >
              <span>📊</span>
              <span>History &amp; Stats</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                setActiveModal('wallet');
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-lime-300 hover:bg-emerald-800/60 cursor-pointer"
            >
              <span>🪙</span>
              <span>Wallet / Deposit</span>
            </button>
            <Link href="/admin" className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-amber-300 hover:bg-emerald-800/60">
              <span>👑</span>
              <span>Admin Panel</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setShowMenuDropdown(false);
                closeGame();
              }}
              className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-rose-300 hover:bg-rose-950/60 cursor-pointer border-t border-white/10 mt-1"
            >
              <span>🚪</span>
              <span>Exit to Lobby</span>
            </button>
          </div>
        )}
      </div>

      {/* 2. SCENIC HEADER WITH FLYING BIRDS & ANIMATED CHARACTER HERO */}
      <div className="relative z-10 px-2.5 pt-1.5">
        <div className="relative">
          <GameTopMandirScene game={currentGame} isSpinning={isDealing} isWinning={lastWin > 0} />
          <div className="pointer-events-none absolute inset-x-0 top-1.5 z-30 text-center px-2">
            <h1
              className="font-serif font-black text-2xl sm:text-3xl uppercase tracking-tight line-clamp-1 leading-none"
              style={{
                background: `linear-gradient(180deg, #ffffff 0%, ${cardTheme.accentTextHex || '#fde047'} 60%, #f59e0b 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.98))'
              }}
            >
              {currentGame.displayName}
            </h1>
          </div>
          <span className="absolute left-2 bottom-2 z-30 rounded-full bg-black/75 border border-amber-400/50 px-3 py-1 text-[11px] sm:text-xs font-mono font-bold text-amber-200">
            🃏 {currentGame.badge || 'CARD TABLE'}
          </span>
        </div>
      </div>

      {/* 3. INTERACTIVE CASINO FELT CARD TABLE */}
      <div className="relative z-20 px-2.5 py-2 my-auto">
        <div
          style={{ borderColor: accentHex }}
          className="relative rounded-2xl border-2 bg-[radial-gradient(ellipse_at_center,#0b5d42_0%,#053324_62%,#021a12_100%)] p-3 sm:p-4 shadow-[inset_0_0_32px_rgba(0,0,0,0.85),0_10px_28px_rgba(0,0,0,0.75)] min-h-[280px] sm:min-h-[320px] flex flex-col justify-between gap-3"
        >
          {/* Felt Table Banner */}
          <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono font-bold text-amber-200/90 border-b border-amber-300/20 pb-1.5">
            <span>♠ ♥ 365 LIVE DECK ♦ ♣</span>
            <span className="text-lime-300">{currentGame.tableCode}</span>
          </div>

          {/* GAME-SPECIFIC CARD ARENA */}
          {kind === 'andar-bahar' && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center justify-around w-full gap-2">
                <div className="flex-1 flex flex-col items-center gap-1 rounded-xl bg-black/30 p-2 border border-white/10">
                  <span className="text-[10px] font-mono font-black text-cyan-300">ANDAR ({payload.andar?.length || 0})</span>
                  <div className="flex items-center justify-center -space-x-5 min-h-[68px]">
                    {(payload.andar || [null]).slice(-4).map((c, i) => (
                      <PlayingCard key={i} card={c} faceDown={!c} size="sm" highlight={payload.winner === 'ANDAR' && i === (payload.andar?.slice(-4).length || 1) - 1} />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center gap-1 shrink-0">
                  <span className="text-[10px] font-mono font-black text-amber-300">JOKER</span>
                  <PlayingCard card={payload.joker} faceDown={!payload.joker} size="md" highlight={Boolean(payload.joker)} />
                </div>

                <div className="flex-1 flex flex-col items-center gap-1 rounded-xl bg-black/30 p-2 border border-white/10">
                  <span className="text-[10px] font-mono font-black text-rose-300">BAHAR ({payload.bahar?.length || 0})</span>
                  <div className="flex items-center justify-center -space-x-5 min-h-[68px]">
                    {(payload.bahar || [null]).slice(-4).map((c, i) => (
                      <PlayingCard key={i} card={c} faceDown={!c} size="sm" highlight={payload.winner === 'BAHAR' && i === (payload.bahar?.slice(-4).length || 1) - 1} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 w-full">
                {[
                  { id: 'ANDAR', label: 'ANDAR (1.9×)' },
                  { id: 'BAHAR', label: 'BAHAR (2.0×)' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChoice(opt.id)}
                    className={`py-2 rounded-xl border-2 font-mono font-black text-xs sm:text-sm cursor-pointer transition ${
                      choice === opt.id
                        ? 'border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_16px_rgba(251,191,36,0.75)]'
                        : 'border-white/20 bg-black/45 text-emerald-100 hover:border-amber-300/60'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {kind === 'dragon-tiger' && (
            <div className="flex flex-col items-center gap-3">
              <div className="grid grid-cols-2 gap-4 w-full items-center">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-xs font-mono font-black text-amber-300">🐉 DRAGON</span>
                  <PlayingCard card={payload.dragon} faceDown={!payload.dragon} size="lg" highlight={payload.winner === 'DRAGON'} />
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-xs font-mono font-black text-orange-300">🐯 TIGER</span>
                  <PlayingCard card={payload.tiger} faceDown={!payload.tiger} size="lg" highlight={payload.winner === 'TIGER'} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 w-full">
                {[
                  { id: 'DRAGON', label: 'DRAGON 2×' },
                  { id: 'TIE', label: 'TIE 8×' },
                  { id: 'TIGER', label: 'TIGER 2×' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChoice(opt.id)}
                    className={`py-2 rounded-xl border-2 font-mono font-black text-xs cursor-pointer transition ${
                      choice === opt.id
                        ? 'border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.75)]'
                        : 'border-white/20 bg-black/45 text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {kind === 'seven-up-down' && (
            <div className="flex flex-col items-center gap-3">
              <PlayingCard card={payload.card} faceDown={!payload.card} size="lg" highlight={Boolean(payload.card)} />
              <div className="grid grid-cols-3 gap-2 w-full">
                {[
                  { id: 'UNDER', label: '< 7 (2×)' },
                  { id: 'EXACT7', label: '= 7 (11×)' },
                  { id: 'OVER', label: '> 7 (2×)' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChoice(opt.id)}
                    className={`py-2.5 rounded-xl border-2 font-mono font-black text-xs sm:text-sm cursor-pointer transition ${
                      choice === opt.id
                        ? 'border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_14px_rgba(251,191,36,0.75)]'
                        : 'border-white/20 bg-black/45 text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {kind === 'teen-patti' && (
            <div className="flex flex-col items-center gap-3">
              <div className="w-full flex flex-col items-center gap-1">
                <span className="text-[11px] font-mono font-black text-rose-300">
                  DEALER {payload.dLabel ? `(${payload.dLabel})` : ''}
                </span>
                <div className="flex items-center justify-center gap-2">
                  {(payload.dealer || [null, null, null]).map((c, i) => (
                    <PlayingCard key={i} card={c} faceDown={!c} size="md" highlight={payload.playerWins === false} />
                  ))}
                </div>
              </div>

              <div className="w-full flex flex-col items-center gap-1">
                <span className="text-[11px] font-mono font-black text-lime-300">
                  YOU {payload.pLabel ? `(${payload.pLabel})` : ''}
                </span>
                <div className="flex items-center justify-center gap-2">
                  {(payload.player || [null, null, null]).map((c, i) => (
                    <PlayingCard key={i} card={c} faceDown={!c} size="md" highlight={payload.playerWins === true} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {kind === 'baccarat-royale' && (
            <div className="flex flex-col items-center gap-3">
              <div className="grid grid-cols-2 gap-3 w-full">
                <div className="flex flex-col items-center gap-1 rounded-xl bg-black/30 p-2 border border-white/10">
                  <span className="text-[11px] font-mono font-black text-cyan-300">
                    PLAYER {typeof payload.pScore === 'number' ? `(${payload.pScore})` : ''}
                  </span>
                  <div className="flex items-center justify-center -space-x-3">
                    {(payload.player || [null, null]).map((c, i) => (
                      <PlayingCard key={i} card={c} faceDown={!c} size="sm" highlight={payload.winner === 'PLAYER'} />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-xl bg-black/30 p-2 border border-white/10">
                  <span className="text-[11px] font-mono font-black text-amber-300">
                    BANKER {typeof payload.bScore === 'number' ? `(${payload.bScore})` : ''}
                  </span>
                  <div className="flex items-center justify-center -space-x-3">
                    {(payload.banker || [null, null]).map((c, i) => (
                      <PlayingCard key={i} card={c} faceDown={!c} size="sm" highlight={payload.winner === 'BANKER'} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 w-full">
                {[
                  { id: 'PLAYER', label: 'PLAYER 2×' },
                  { id: 'TIE', label: 'TIE 8×' },
                  { id: 'BANKER', label: 'BANKER 1.95×' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChoice(opt.id)}
                    className={`py-2 rounded-xl border-2 font-mono font-black text-[11px] sm:text-xs cursor-pointer transition ${
                      choice === opt.id
                        ? 'border-amber-200 bg-amber-400 text-slate-950'
                        : 'border-white/20 bg-black/45 text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {kind === 'poker-kingdom' && (
            <div className="flex flex-col items-center gap-3">
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 w-full place-items-center py-2">
                {(roundState?.finalHand || roundState?.hand || [null, null, null, null, null]).map((c, i) => (
                  <PlayingCard
                    key={i}
                    card={c}
                    faceDown={!c}
                    held={roundState?.phase === 'hold' && pokerHolds[i]}
                    highlight={roundState?.phase === 'settled' && (roundState?.winAmount || 0) > 0}
                    size="md"
                    onClick={
                      roundState?.phase === 'hold'
                        ? () =>
                            setPokerHolds((prev) => {
                              const next = [...prev];
                              next[i] = !next[i];
                              return next;
                            })
                        : null
                    }
                  />
                ))}
              </div>
              <div className="text-[10px] sm:text-xs font-mono text-amber-200/90 text-center">
                Jacks+ 1.5× &bull; 2 Pair 2× &bull; Flush 8× &bull; Full House 12× &bull; Royal 100×
              </div>
            </div>
          )}

          {kind === 'blackjack-21' && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] font-mono font-black text-rose-300">
                  DEALER {typeof roundState?.dTotal === 'number' ? `(${roundState.dTotal})` : ''}
                </span>
                <div className="flex items-center justify-center gap-2">
                  {roundState?.dealer
                    ? roundState.dealer.map((c, i) => <PlayingCard key={i} card={c} size="md" />)
                    : roundState?.dealerVisible
                    ? [roundState.dealerVisible[0], null].map((c, i) => (
                        <PlayingCard key={i} card={c} faceDown={!c} size="md" />
                      ))
                    : [null, null].map((_, i) => <PlayingCard key={i} faceDown={true} size="md" />)}
                </div>
              </div>

              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] font-mono font-black text-lime-300">
                  YOU {typeof roundState?.pTotal === 'number' ? `(${roundState.pTotal})` : ''}
                </span>
                <div className="flex items-center justify-center gap-2">
                  {(roundState?.player || [null, null]).map((c, i) => (
                    <PlayingCard key={i} card={c} faceDown={!c} size="md" highlight={(roundState?.winAmount || 0) > 0} />
                  ))}
                </div>
              </div>

              {roundState?.phase === 'playing' && (
                <div className="grid grid-cols-3 gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => handleAction('hit')}
                    className="py-2 rounded-xl bg-emerald-500 text-slate-950 font-mono font-black text-xs cursor-pointer hover:brightness-110"
                  >
                    HIT
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('stand')}
                    className="py-2 rounded-xl bg-amber-400 text-slate-950 font-mono font-black text-xs cursor-pointer hover:brightness-110"
                  >
                    STAND
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('double')}
                    className="py-2 rounded-xl bg-rose-500 text-white font-mono font-black text-xs cursor-pointer hover:brightness-110"
                  >
                    2× DOUBLE
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4. BOTTOM BET & DEAL CONTROL DOCK */}
      <div className="relative z-30 mt-auto bg-gradient-to-t from-black via-[#0d1d17] to-[#132921]/95 border-t-2 border-amber-400/50 px-2.5 pt-2 pb-3 space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-400/45 bg-black/75 px-3 py-1.5">
          <span className="text-[11px] sm:text-xs font-mono font-bold text-emerald-300 truncate">{bannerMsg}</span>
          <span className="font-mono font-black text-base sm:text-lg text-amber-300 shrink-0">
            {lastWin > 0 ? `🪙 ${formatCoins(lastWin)}` : '52-DECK'}
          </span>
        </div>

        {showQuickBets && (
          <div className="grid grid-cols-6 gap-1 rounded-xl border border-amber-400/45 bg-black/95 p-1.5 shadow-xl">
            {(allowedBets || [1, 5, 10, 25, 50, 100]).map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  selectQuickBet(amt);
                  setShowQuickBets(false);
                }}
                disabled={isDealing || inActiveTwoStep}
                className={`py-1 rounded-lg text-[10px] font-mono font-black border cursor-pointer ${
                  bet === amt ? 'border-amber-200 bg-amber-400 text-slate-950' : 'border-white/15 bg-slate-900 text-slate-200'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowStatsDrawer(true)}
              className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-amber-400/50 bg-[#1a3329] text-sm sm:text-base font-serif font-black text-amber-300 cursor-pointer"
            >
              i
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('wallet')}
              className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-white/20 bg-[#142a22] text-base sm:text-lg cursor-pointer"
              title="Wallet Deposit"
            >
              🪙
            </button>
          </div>

          <div className="flex items-center rounded-full border border-amber-400/55 bg-black/85 px-1.5 py-1">
            <button
              type="button"
              onClick={() => changeBet(-1)}
              disabled={isDealing || inActiveTwoStep || bet <= (allowedBets?.[0] ?? 1)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 text-white font-black text-lg sm:text-xl disabled:opacity-30 cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setShowQuickBets((prev) => !prev)}
              className="flex flex-col items-center px-2.5 sm:px-3 min-w-[60px] cursor-pointer"
            >
              <span className="text-[9px] sm:text-[10px] font-mono font-bold uppercase text-amber-300 leading-none">
                TOTAL BET
              </span>
              <span className="text-sm sm:text-base font-mono font-black text-white leading-tight">{formatCoins(bet)}</span>
            </button>
            <button
              type="button"
              onClick={() => changeBet(1)}
              disabled={isDealing || inActiveTwoStep || bet >= (allowedBets?.[allowedBets.length - 1] ?? 100)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 text-white font-black text-lg sm:text-xl disabled:opacity-30 cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              if (kind === 'poker-kingdom') {
                handleAction(roundState?.phase === 'hold' ? 'draw' : 'deal');
              } else if (kind === 'blackjack-21') {
                handleAction(roundState?.phase === 'playing' ? 'stand' : 'deal');
              } else {
                handleAction('play');
              }
            }}
            disabled={isDealing || (!inActiveTwoStep && balance < bet)}
            className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] flex-col items-center justify-center rounded-full border-2 border-lime-200 bg-gradient-to-b from-lime-300 via-emerald-500 to-green-700 text-slate-950 font-black shadow-[0_0_24px_rgba(74,222,128,0.65)] hover:brightness-110 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <span className="text-base sm:text-lg leading-none">🃏</span>
            <span className="text-[11px] sm:text-xs tracking-wider leading-none mt-0.5">
              {kind === 'poker-kingdom' && roundState?.phase === 'hold'
                ? 'DRAW'
                : kind === 'blackjack-21' && roundState?.phase === 'playing'
                ? 'STAND'
                : 'DEAL'}
            </span>
          </button>
        </div>
      </div>

      {/* QUICK-SWITCH ALL 50 GAMES OVERLAY */}
      {showQuickGrid && (
        <QuickSwitchGamesOverlay
          currentGameId={currentGame.id}
          onSelectGame={openGame}
          onClose={() => setShowQuickGrid(false)}
        />
      )}

      {/* DETAILS DRAWER */}
      {showStatsDrawer && (
        <div onClick={() => setShowStatsDrawer(false)} className="absolute inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm p-2">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-h-[82%] overflow-y-auto rounded-2xl border-2 border-amber-400/60 bg-[#05241b] p-2.5 shadow-2xl">
            <div className="flex items-center justify-between px-1 pb-2 mb-2 border-b border-white/10">
              <span className="font-serif font-black text-xs uppercase text-amber-300">{currentGame.displayName} &bull; Details</span>
              <button type="button" onClick={() => setShowStatsDrawer(false)} className="rounded-lg bg-white/10 px-2 py-0.5 text-xs font-bold text-white cursor-pointer">
                Close ✕
              </button>
            </div>
            <GameTabs />
          </div>
        </div>
      )}
    </div>
  );
}
