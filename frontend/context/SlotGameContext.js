'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  STRIP,
  ALLOWED_BETS,
  executeSpin,
  GAME_VERSIONS,
  DEFAULT_GAME_VERSION,
  computeTable,
  calculateBankrollReserve,
  DAILY_FEASIBILITY_SCHEDULE,
  getTodayDayName,
  getTodayDateString,
  normalizeDateList,
  getDefaultDailyFeasibility,
  splitBetForOwnerAndPool,
  calculateTurnoverProgress,
  formatCoins
} from '@/lib/slotMath';
import { slotAudio } from '@/lib/slotAudio';
import { pinataAudio } from '@/components/slot/PinataAudio';
import { apiFetch } from '@/lib/api';
import { GAMES_CATALOG } from '@/lib/gamesCatalog';

const SlotGameContext = createContext(null);

const BASE_TABLE_METRICS = {
  'tbl-royale-main': { activePlayers: 4, totalSpins: 341, totalWagered: 131700, totalPaid: 113500 },
  'tbl-lucky-cat': { activePlayers: 3, totalSpins: 128, totalWagered: 44800, totalPaid: 36900 },
  'tbl-golden-dog': { activePlayers: 2, totalSpins: 94, totalWagered: 32500, totalPaid: 26100 },
  'tbl-royal-elephant': { activePlayers: 2, totalSpins: 76, totalWagered: 29400, totalPaid: 23800 },
  'tbl-cyber-wolf': { activePlayers: 3, totalSpins: 112, totalWagered: 41200, totalPaid: 33400 }
};

const DEFAULT_GAME_TABLES = GAMES_CATALOG.map((game, idx) => {
  const tableId = idx === 0 ? 'tbl-royale-main' : `tbl-${game.id}`;
  const metrics = BASE_TABLE_METRICS[tableId] || {
    activePlayers: 1 + (idx % 3),
    totalSpins: 40 + idx * 3,
    totalWagered: 12000 + idx * 800,
    totalPaid: 8400 + idx * 550
  };
  return {
    id: tableId,
    gameName: game.displayName,
    tableCode: game.tableCode,
    mode: `${game.animalName} · ${game.gameType || 'Spin-Based'} 3×3`,
    minBet: game.minBet || 1,
    maxBet: game.maxBet || 100,
    activePlayers: metrics.activePlayers,
    totalSpins: metrics.totalSpins,
    totalWagered: metrics.totalWagered,
    totalPaid: metrics.totalPaid,
    status: 'Active'
  };
});

export function SlotGameProvider({ children }) {
  const router = useRouter();
  const auth = useAuth();
  const user = auth?.user;
  const token = auth?.token;

  // Active Modal Navigation (declared early so openGame & startSpin can reference)
  const [activeModal, setActiveModal] = useState(null);

  // 0. Active Selected Game Title in the Arcade Lobby (defaults to 'pinata-wins' matching reference video)
  const [activeGameId, setActiveGameId] = useState('pinata-wins');
  // Tracks whether the game cabinet is actively open/launched from a card
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Subscribe to hashchange event (e.g. navigation to #machine)
  useEffect(() => {
    const handleHash = () => {
      if (typeof window !== 'undefined' && window.location.hash === '#machine') {
        setIsGameOpen(true);
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Royal Lion on Card Top Header State + Launch Interstitial Ad (Spec 3.2)
  const [headerLionActive, setHeaderLionActive] = useState(true);
  const [lionPounceTrigger, setLionPounceTrigger] = useState(0);
  const [pendingAdGameId, setPendingAdGameId] = useState(null);

  const triggerHeaderLionPounce = useCallback(() => {
    setHeaderLionActive(true);
    setLionPounceTrigger((prev) => prev + 1);
    slotAudio.playLionRoar(0.8);
  }, []);

  const launchGameNow = useCallback((gameId) => {
    setActiveGameId(gameId);
    setIsGameOpen(true);
    setActiveModal(null);
    setHeaderLionActive(true);
    setLionPounceTrigger((prev) => prev + 1);
    slotAudio.playSpinClick();

    if (typeof window !== 'undefined') {
      setTimeout(() => {
        const el = document.getElementById('machine');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, []);

  const openGame = useCallback((gameId) => {
    setActiveModal(null);
    setPendingAdGameId(gameId || 'pinata-wins');
  }, []);

  const completeGameLaunchAfterAd = useCallback(() => {
    const id = pendingAdGameId || activeGameId || 'pinata-wins';
    setPendingAdGameId(null);
    launchGameNow(id);
  }, [pendingAdGameId, activeGameId, launchGameNow]);

  const cancelGameLaunchAd = useCallback(() => {
    setPendingAdGameId(null);
  }, []);

  const closeGame = useCallback(() => {
    setIsGameOpen(false);
  }, []);

  // 1. Certified Game Version Engine
  const [gameVersion, setGameVersion] = useState(DEFAULT_GAME_VERSION);

  // 2. Core Wallet & Bet State
  const [balance, setBalance] = useState(245500);
  const [bet, setBet] = useState(1);
  const [lastWin, setLastWin] = useState(0);
  const [lastSpinId, setLastSpinId] = useState('#8F2A-91C');
  const [lastSpinResult, setLastSpinResult] = useState(null);

  // 3. Reel Stops: Starting default indices [14, 17, 10]
  // Stop 14: B (BAR), Stop 17: 7 (Seven), Stop 10: D (Diamond)
  const [stops, setStops] = useState([14, 17, 10]);
  const [isSpinning, setIsSpinning] = useState(false);

  // 4. Session Statistics (User spec: spins, wagered, won, hits, biggest)
  const [stats, setStats] = useState({
    spins: 0,
    wagered: 0,
    won: 0,
    hits: 0,
    biggest: 0
  });

  // 5. Auto-spin Configuration
  const [autoSpin, setAutoSpin] = useState({
    active: false,
    spinsRemaining: 0,
    stopOnWinLimit: 0,
    stopOnLossLimit: 0,
    startBalance: 245500,
    totalWon: 0
  });

  // Configurable Free Spins / Bonus Auto-Run Quantity (default 15, adjustable in-game & admin)
  const [freeSpinsQuantity, setFreeSpinsQuantity] = useState(15);

  // 6. Spin History Audit Log
  const [spinHistory, setSpinHistory] = useState([
    {
      spinId: '#8F2A-91C',
      timestamp: '11:20:00 AM',
      bet: 100,
      stops: [17, 17, 17],
      line: ['7', '7', '7'],
      multiplier: 150,
      win: 15000,
      balance: 245500,
      winPattern: 'Three Sevens (150×)',
      version: DEFAULT_GAME_VERSION
    }
  ]);

  // 7. Append-only Financial Ledger
  const [ledger, setLedger] = useState([
    {
      id: 'tx_init_01',
      type: 'DEPOSIT',
      amount: 245500,
      balanceAfter: 245500,
      ref: 'GATEWAY_DEP_1001',
      timestamp: '10:30:00 AM'
    }
  ]);

  // 8. Responsible Gaming Limits
  const [limits, setLimits] = useState({
    dailyDepositLimit: 50000,
    dailyLossLimit: 25000,
    sessionLimitMinutes: 60,
    sessionStartTime: 0,
    selfExcluded: false,
    coolOffUntil: null
  });

  // 9. KYC State (18+ Verification)
  const [kyc, setKyc] = useState({
    status: 'Verified',
    dob: '2000-01-15',
    country: 'International (Licensed)',
    verifiedAt: '2026-11-20'
  });

  // 10. Social Rooms / Lobbies
  const [currentRoom, setCurrentRoom] = useState('Pool A');

  // 11. Admin GGR & RTP Metrics
  const [adminMetrics, setAdminMetrics] = useState({
    totalBets: 100,
    totalWins: 15000,
    spinsCount: 1,
    ggr: -14900,
    actualRtp: 150.0,
    bankroll: 5500000
  });

  // 12. Owner 30% Direct Vault & 70% Player Payout Pool (Spec Section 5.1)
  const [ownerVault, setOwnerVault] = useState({
    balance: 50000,
    totalCutEarned: 50000,
    cutRate: 0.30
  });

  const [revolvingPool, setRevolvingPool] = useState({
    balance: 200000,
    activePlayersCount: 5,
    totalWinsDistributed: 15000
  });

  // 13. Turnover / Wagering Requirement (Spec Requirements 14 & 15)
  // User must spin all initially inserted/deposited amount before withdrawal is permitted
  const [turnover, setTurnover] = useState({
    initialDeposit: 10000,
    totalSpun: 10000,
    isTurnoverMet: true
  });

  // 14. Daily Winning Feasibility (Spec Requirement 12)
  const [dailySchedule, setDailySchedule] = useState(() => ({ ...DAILY_FEASIBILITY_SCHEDULE }));

  const [dailyFeasibility, setDailyFeasibility] = useState(() => {
    const todayName = getTodayDayName();
    const def = getDefaultDailyFeasibility(todayName);
    return {
      day: todayName,
      todayDate: getTodayDateString(),
      noWinDates: [],
      isNoWinToday: false,
      baseRtp: def.baseRtp,
      customRtp: null,
      effectiveRtp: def.baseRtp,
      description: def.description,
      volatilityFactor: def.volatilityFactor
    };
  });

  // 15. Withdrawal Queue with Owner Approval (Spec Requirement 15)
  const [withdrawals, setWithdrawals] = useState([]);

  // 15b. Admin Uploaded Deposit QR & Manual QR Deposit Approval Queue (Spec Section 4.1)
  const [depositQr, setDepositQr] = useState({
    imageDataUrl: '',
    upiId: '365slots@upi',
    note: 'Scan QR & pay via any UPI app, then submit payment reference for manual Admin credit.',
    updatedAt: null
  });
  const [depositRequests, setDepositRequests] = useState([]);

  // 15c. Admin Free Mobile OTP Gateway Config
  const [otpGateway, setOtpGateway] = useState({
    activeProvider: 'auto',
    effectiveProvider: 'instant-otp',
    textbeeApiKey: '',
    textbeeDeviceId: '',
    httpsmsApiKey: '',
    httpsmsFrom: '',
    ntfyTopic: '',
    telegramBotToken: '',
    telegramChatId: '',
    fast2smsApiKey: '',
    textbeltKey: '',
    updatedAt: null
  });

  // 16. Admin Users Directory (Users for Game & Points Table)
  const [usersDirectory, setUsersDirectory] = useState([
    {
      id: 'user_paw_01',
      gamerTag: 'CyberPaw99',
      email: 'gamer@pawgame.com',
      avatar: '🐱',
      level: 42,
      rank: 'Grandmaster Feline',
      points: 245500,
      initialDeposit: 10000,
      totalSpun: 10000,
      totalWagered: 24800,
      totalWon: 21400,
      withdrawn: 0,
      spinsCount: 64,
      kycStatus: 'Verified',
      status: 'Active',
      currentGame: '365 SLOTS Royale',
      lastActive: 'Online Now'
    },
    {
      id: 'user_paw_02',
      gamerTag: 'NeonWolf',
      email: 'wolf@pawgame.com',
      avatar: '🐺',
      level: 28,
      rank: 'Elite Striker',
      points: 84200,
      initialDeposit: 20000,
      totalSpun: 26500,
      totalWagered: 26500,
      totalWon: 22900,
      withdrawn: 5000,
      spinsCount: 92,
      kycStatus: 'Verified',
      status: 'Active',
      currentGame: '365 SLOTS Royale',
      lastActive: '2m ago'
    },
    {
      id: 'user_paw_03',
      gamerTag: 'MechaFox',
      email: 'fox@pawgame.com',
      avatar: '🦊',
      level: 19,
      rank: 'Cyber Scout',
      points: 41800,
      initialDeposit: 15000,
      totalSpun: 12400,
      totalWagered: 12400,
      totalWon: 9800,
      withdrawn: 0,
      spinsCount: 47,
      kycStatus: 'Verified',
      status: 'Active',
      currentGame: '365 SLOTS Royale',
      lastActive: '5m ago'
    },
    {
      id: 'user_paw_04',
      gamerTag: 'SolarProwler',
      email: 'solar@pawgame.com',
      avatar: '🦁',
      level: 34,
      rank: 'Gold VIP',
      points: 112000,
      initialDeposit: 50000,
      totalSpun: 68000,
      totalWagered: 68000,
      totalWon: 59400,
      withdrawn: 10000,
      spinsCount: 138,
      kycStatus: 'Verified',
      status: 'Active',
      currentGame: 'VIP High-Roller',
      lastActive: '8m ago'
    },
    {
      id: 'user_paw_05',
      gamerTag: 'ViperCat',
      email: 'viper@pawgame.com',
      avatar: '🐯',
      level: 12,
      rank: 'Challenger',
      points: 19500,
      initialDeposit: 10000,
      totalSpun: 6200,
      totalWagered: 6200,
      totalWon: 4100,
      withdrawn: 0,
      spinsCount: 31,
      kycStatus: 'Pending',
      status: 'Active',
      currentGame: 'Lobby',
      lastActive: '14m ago'
    }
  ]);

  // 17. Admin Game Tables Registry (All 5 Animal Slot Tables)
  const [gameTables, setGameTables] = useState(DEFAULT_GAME_TABLES);

  // Client-side persistence on mount (Spec Requirement 10: "Data client k pass save hoga")
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const timer = setTimeout(() => {
      try {
        const savedBal = localStorage.getItem('pawgame_slot_balance');
        if (savedBal !== null && !isNaN(Number(savedBal))) {
          setBalance(Number(savedBal));
        }

        const savedLedger = localStorage.getItem('pawgame_slot_ledger');
        if (savedLedger) {
          setLedger(JSON.parse(savedLedger));
        }

        const savedHistory = localStorage.getItem('pawgame_slot_history');
        if (savedHistory) {
          setSpinHistory(JSON.parse(savedHistory));
        }

        const savedStats = localStorage.getItem('pawgame_slot_stats');
        if (savedStats) {
          setStats(JSON.parse(savedStats));
        }

        const savedOwner = localStorage.getItem('pawgame_owner_account');
        if (savedOwner) {
          setOwnerVault(JSON.parse(savedOwner));
        }

        const savedPool = localStorage.getItem('pawgame_revolving_pool');
        if (savedPool) {
          setRevolvingPool(JSON.parse(savedPool));
        }

        const savedTurnover = localStorage.getItem('pawgame_turnover');
        if (savedTurnover) {
          setTurnover(JSON.parse(savedTurnover));
        }

        const savedFeasibility = localStorage.getItem('pawgame_daily_feasibility');
        const savedSchedule = localStorage.getItem('pawgame_daily_schedule');
        let loadedSchedule = DAILY_FEASIBILITY_SCHEDULE;
        if (savedSchedule) {
          loadedSchedule = JSON.parse(savedSchedule);
          setDailySchedule(loadedSchedule);
        }

        if (savedFeasibility) {
          const parsedF = JSON.parse(savedFeasibility);
          const todayName = getTodayDayName();
          const savedNoWinDates = normalizeDateList(parsedF?.noWinDates);
          if (parsedF.day === todayName) {
            setDailyFeasibility({ ...parsedF, noWinDates: savedNoWinDates });
          } else {
            const todayDef = loadedSchedule[todayName] || getDefaultDailyFeasibility(todayName);
            setDailyFeasibility({
              day: todayName,
              noWinDates: savedNoWinDates,
              baseRtp: todayDef.baseRtp,
              customRtp: null,
              effectiveRtp: todayDef.baseRtp,
              description: todayDef.description,
              volatilityFactor: todayDef.volatilityFactor
            });
          }
        }

        const savedAdminMetrics = localStorage.getItem('pawgame_admin_metrics');
        if (savedAdminMetrics) {
          setAdminMetrics(JSON.parse(savedAdminMetrics));
        }

        const savedLimits = localStorage.getItem('pawgame_limits');
        if (savedLimits) {
          setLimits(JSON.parse(savedLimits));
        }

        const savedKyc = localStorage.getItem('pawgame_kyc');
        if (savedKyc) {
          setKyc(JSON.parse(savedKyc));
        }

        const savedWithdrawals = localStorage.getItem('pawgame_withdrawals');
        if (savedWithdrawals) {
          setWithdrawals(JSON.parse(savedWithdrawals));
        }

        const savedDepositQr = localStorage.getItem('pawgame_deposit_qr');
        if (savedDepositQr) {
          setDepositQr(JSON.parse(savedDepositQr));
        }

        const savedDepositRequests = localStorage.getItem('pawgame_deposit_requests');
        if (savedDepositRequests) {
          setDepositRequests(JSON.parse(savedDepositRequests));
        }

        const savedUsersDir = localStorage.getItem('pawgame_users_directory');
        if (savedUsersDir) {
          setUsersDirectory(JSON.parse(savedUsersDir));
        }

        const savedTables = localStorage.getItem('pawgame_game_tables');
        if (savedTables) {
          const parsedTables = JSON.parse(savedTables);
          if (Array.isArray(parsedTables)) {
            const byCode = new Map(parsedTables.map((t) => [t.tableCode, t]));
            const merged = DEFAULT_GAME_TABLES.map((def) => byCode.get(def.tableCode) || def);
            setGameTables(merged);
          }
        }

        const savedFreeQty = localStorage.getItem('pawgame_free_spins_qty');
        if (savedFreeQty !== null && !isNaN(Number(savedFreeQty))) {
          setFreeSpinsQuantity(Math.min(100, Math.max(1, Number(savedFreeQty))));
        }
      } catch (err) {
        console.warn('Could not load stored data from localStorage:', err);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Sync state to localStorage whenever state updates (Spec Requirement 10)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_slot_balance', balance.toString());
    } catch {}
  }, [balance]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_slot_ledger', JSON.stringify(ledger));
    } catch {}
  }, [ledger]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_slot_history', JSON.stringify(spinHistory));
    } catch {}
  }, [spinHistory]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_slot_stats', JSON.stringify(stats));
    } catch {}
  }, [stats]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_owner_account', JSON.stringify(ownerVault));
    } catch {}
  }, [ownerVault]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_revolving_pool', JSON.stringify(revolvingPool));
    } catch {}
  }, [revolvingPool]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_turnover', JSON.stringify(turnover));
    } catch {}
  }, [turnover]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_daily_feasibility', JSON.stringify(dailyFeasibility));
    } catch {}
  }, [dailyFeasibility]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_withdrawals', JSON.stringify(withdrawals));
    } catch {}
  }, [withdrawals]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_users_directory', JSON.stringify(usersDirectory));
    } catch {}
  }, [usersDirectory]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_game_tables', JSON.stringify(gameTables));
    } catch {}
  }, [gameTables]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_daily_schedule', JSON.stringify(dailySchedule));
    } catch {}
  }, [dailySchedule]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_admin_metrics', JSON.stringify(adminMetrics));
    } catch {}
  }, [adminMetrics]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_limits', JSON.stringify(limits));
    } catch {}
  }, [limits]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_kyc', JSON.stringify(kyc));
    } catch {}
  }, [kyc]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_free_spins_qty', String(freeSpinsQuantity));
    } catch {}
  }, [freeSpinsQuantity]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_deposit_qr', JSON.stringify(depositQr));
    } catch {}
  }, [depositQr]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('pawgame_deposit_requests', JSON.stringify(depositRequests));
    } catch {}
  }, [depositRequests]);

  // Hydrate live state from Node + MongoDB backend when online
  const syncFromBackend = useCallback(async () => {
    const isRealToken = token && !token.startsWith('mock_token_');
    const stateRes = await apiFetch('/game/state', {
      token: isRealToken ? token : undefined
    });

    if (stateRes.ok && stateRes.data?.success) {
      const d = stateRes.data;
      if (typeof d.freeSpinsQuantity === 'number') {
        setFreeSpinsQuantity(d.freeSpinsQuantity);
      }
      if (d.dailyFeasibility) {
        setDailyFeasibility((prev) => ({ ...prev, ...d.dailyFeasibility }));
      }
      if (Array.isArray(d.gameTables) && d.gameTables.length > 0) {
        setGameTables(d.gameTables.map((t) => ({ ...t, id: t.tableId || t._id })));
      }
      if (d.user) {
        setBalance(d.user.points ?? 0);
        setTurnover({
          initialDeposit: d.user.initialDeposit ?? 0,
          totalSpun: d.user.totalSpun ?? 0,
          isTurnoverMet: (d.user.totalSpun ?? 0) >= (d.user.initialDeposit ?? 0)
        });
        setStats({
          spins: d.user.spinsCount ?? 0,
          wagered: d.user.totalWagered ?? 0,
          won: d.user.totalWon ?? 0,
          hits: d.user.hitsCount ?? 0,
          biggest: d.user.biggestWin ?? 0
        });
      }
      if (Array.isArray(d.spins)) {
        setSpinHistory(d.spins);
      }
      if (Array.isArray(d.ledger)) {
        setLedger(d.ledger.map((tx) => ({ ...tx, id: tx.txId || tx._id })));
      }
      if (Array.isArray(d.withdrawals)) {
        setWithdrawals(d.withdrawals.map((w) => ({ ...w, id: w.requestId || w._id })));
      }
      if (d.depositQr) {
        setDepositQr((prev) => ({ ...prev, ...d.depositQr }));
      }
      if (Array.isArray(d.depositRequests)) {
        setDepositRequests(d.depositRequests.map((r) => ({ ...r, id: r.requestId || r._id })));
      }
    }

    if (isRealToken && user?.role === 'Admin') {
      const adminRes = await apiFetch('/admin/overview', { token });
      if (adminRes.ok && adminRes.data?.success) {
        const ad = adminRes.data;
        if (Array.isArray(ad.users)) setUsersDirectory(ad.users);
        if (Array.isArray(ad.gameTables)) {
          setGameTables(ad.gameTables.map((t) => ({ ...t, id: t.tableId || t._id })));
        }
        if (Array.isArray(ad.recentSpins)) setSpinHistory(ad.recentSpins);
        if (Array.isArray(ad.ledger)) {
          setLedger(ad.ledger.map((tx) => ({ ...tx, id: tx.txId || tx._id })));
        }
        if (Array.isArray(ad.withdrawals)) {
          setWithdrawals(ad.withdrawals.map((w) => ({ ...w, id: w.requestId || w._id })));
        }
        if (Array.isArray(ad.depositRequests)) {
          setDepositRequests(ad.depositRequests.map((r) => ({ ...r, id: r.requestId || r._id })));
        }
        if (ad.platformState) {
          if (ad.platformState.ownerVault) setOwnerVault(ad.platformState.ownerVault);
          if (ad.platformState.revolvingPool) setRevolvingPool(ad.platformState.revolvingPool);
          if (ad.platformState.dailySchedule) setDailySchedule(ad.platformState.dailySchedule);
          if (ad.platformState.dailyFeasibility) {
            setDailyFeasibility((prev) => ({ ...prev, ...ad.platformState.dailyFeasibility }));
          }
          if (ad.platformState.depositQr) {
            setDepositQr((prev) => ({ ...prev, ...ad.platformState.depositQr }));
          }
          if (ad.platformState.otpGateway) {
            setOtpGateway((prev) => ({ ...prev, ...ad.platformState.otpGateway }));
          }
          if (typeof ad.platformState.freeSpinsQuantity === 'number') {
            setFreeSpinsQuantity(ad.platformState.freeSpinsQuantity);
          }
          if (ad.platformState.adminMetrics) setAdminMetrics(ad.platformState.adminMetrics);
        }
      }
    }
  }, [token, user?.role]);

  useEffect(() => {
    const timer = setTimeout(() => {
      syncFromBackend();
    }, 0);
    return () => clearTimeout(timer);
  }, [syncFromBackend]);

  // Derived directory keeping active signed-in player synced without synchronous effect setState
  const syncedUsersDirectory = useMemo(() => {
    if (!user || user.role === 'Admin') return usersDirectory;
    const idx = usersDirectory.findIndex(
      u => u.email?.toLowerCase() === user.email?.toLowerCase() || u.gamerTag === user.gamerTag
    );
    if (idx >= 0) {
      return usersDirectory.map((u, i) =>
        i === idx
          ? {
              ...u,
              avatar: user.avatar || u.avatar,
              points: balance,
              kycStatus: user.kycStatus || u.kycStatus,
              currentGame: isGameOpen ? '365 SLOTS Royale' : 'Lobby',
              lastActive: 'Online Now'
            }
          : u
      );
    }
    return [
      {
        id: user.id || `user_${user.gamerTag}`,
        gamerTag: user.gamerTag,
        email: user.email,
        avatar: user.avatar || '🐱',
        level: user.level || 1,
        rank: user.rank || 'Player',
        points: balance,
        initialDeposit: turnover.initialDeposit,
        totalSpun: turnover.totalSpun,
        totalWagered: stats.wagered,
        totalWon: stats.won,
        withdrawn: 0,
        spinsCount: stats.spins,
        kycStatus: user.kycStatus || 'Verified',
        status: 'Active',
        currentGame: isGameOpen ? '365 SLOTS Royale' : 'Lobby',
        lastActive: 'Online Now'
      },
      ...usersDirectory
    ];
  }, [usersDirectory, user, balance, isGameOpen, turnover.initialDeposit, turnover.totalSpun, stats.wagered, stats.won, stats.spins]);

  // Sound toggle
  const [soundMuted, setSoundMuted] = useState(false);
  const toggleSound = () => {
    slotAudio.toggleMute();
    const muted = pinataAudio.toggleMute();
    setSoundMuted(muted);
  };

  // Bet step adjustments along ALLOWED_BETS ladder [1..100]
  const changeBet = (delta) => {
    if (isSpinning) return;
    let currentIndex = ALLOWED_BETS.indexOf(bet);
    if (currentIndex === -1) {
      currentIndex = ALLOWED_BETS.reduce(
        (bestIdx, amt, idx) =>
          Math.abs(amt - bet) < Math.abs(ALLOWED_BETS[bestIdx] - bet) ? idx : bestIdx,
        0
      );
    }
    let nextIndex = currentIndex + delta;
    if (nextIndex < 0) nextIndex = 0;
    if (nextIndex >= ALLOWED_BETS.length) nextIndex = ALLOWED_BETS.length - 1;
    setBet(ALLOWED_BETS[nextIndex]);
    slotAudio.playSpinClick();
  };

  const setMaxBet = () => {
    if (isSpinning) return;
    setBet(ALLOWED_BETS[ALLOWED_BETS.length - 1]);
    slotAudio.playSpinClick();
  };

  // Refill balance when depleted
  const refillBalance = useCallback((amount = 10000) => {
    const playerName = user?.gamerTag || 'Player';
    setBalance((prev) => {
      const newBal = prev + amount;
      setLedger((l) => [
        {
          id: `tx_${Date.now()}_refill`,
          playerName,
          type: 'DEPOSIT',
          amount,
          balanceAfter: newBal,
          ref: 'FREE_REFILL',
          timestamp: new Date().toLocaleTimeString()
        },
        ...l
      ]);
      return newBal;
    });
  }, [user]);

  // Quick adjust balance for slot games (delta can be positive or negative)
  const adjustBalance = useCallback((delta) => {
    const playerName = user?.gamerTag || 'Player';
    setBalance((prev) => {
      const num = Number(delta) || 0;
      const newBal = Math.max(0, prev + num);
      if (num !== 0) {
        setLedger((l) => [
          {
            id: `tx_${Date.now()}_adj`,
            playerName,
            type: num > 0 ? 'WIN_CREDIT' : 'BET_DEBIT',
            amount: Math.abs(num),
            balanceAfter: newBal,
            ref: num > 0 ? 'SLOT_WIN' : 'SLOT_BET',
            timestamp: new Date().toLocaleTimeString()
          },
          ...l
        ]);
      }
      return newBal;
    });
  }, [user]);

  /**
   * Process Bet Split: 20% to Owner's Account, 80% to Revolving Player Pool (Requirement 13)
   * Also tracks turnover progress (Requirement 14)
   */
  const processBetHouseSplit = useCallback((betAmount) => {
    const num = Math.max(0, Number(betAmount) || 0);
    if (num <= 0) return;

    const { ownerCut, poolCut } = splitBetForOwnerAndPool(num);

    // 20% directly to Owner Account
    setOwnerVault(prev => ({
      ...prev,
      balance: prev.balance + ownerCut,
      totalCutEarned: prev.totalCutEarned + ownerCut
    }));

    // 80% revolves around all users' winnings and losses in Prize Pool
    setRevolvingPool(prev => ({
      ...prev,
      balance: prev.balance + poolCut
    }));

    // Update turnover / spin requirement tracking (Requirement 14)
    setTurnover(prev => {
      const nextSpun = prev.totalSpun + num;
      const isMet = nextSpun >= prev.initialDeposit;
      return {
        ...prev,
        totalSpun: nextSpun,
        isTurnoverMet: isMet
      };
    });

    // Update Session Statistics
    setStats(prev => ({
      ...prev,
      spins: prev.spins + 1,
      wagered: prev.wagered + num
    }));
  }, []);

  /**
   * Record Spin Payout: Deducts win from Revolving Pool (keeping Owner 20% untouched)
   */
  const recordSpinPayout = useCallback((winAmount) => {
    const win = Math.max(0, Number(winAmount) || 0);
    if (win <= 0) return;

    setRevolvingPool(prev => ({
      ...prev,
      balance: Math.max(0, prev.balance - win),
      totalWinsDistributed: prev.totalWinsDistributed + win
    }));

    setStats(prev => ({
      ...prev,
      won: prev.won + win,
      hits: prev.hits + 1,
      biggest: Math.max(prev.biggest, win)
    }));
  }, []);

  /**
   * Record a full spin from PinataWinsGame into spinHistory, adminMetrics, gameTables & usersDirectory
   */
  const recordPinataSpin = useCallback(({ betAmount, winAmount, multiplier = 1, stops = [], line = [], balanceAfter, winPattern = 'No Win', gameName = '365 SLOTS Royale', tableCode = 'TBL-01' }) => {
    const betNum = Math.max(0, Number(betAmount) || 0);
    const winNum = Math.max(0, Number(winAmount) || 0);
    const spinId = `#${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const timestamp = new Date().toLocaleTimeString();
    const playerName = user?.gamerTag || 'Player';

    setSpinHistory(prev => [
      {
        spinId,
        playerName,
        gameName,
        tableCode,
        timestamp,
        bet: betNum,
        stops,
        line,
        multiplier,
        win: winNum,
        balance: balanceAfter,
        winPattern
      },
      ...prev.slice(0, 99)
    ]);

    setAdminMetrics(prev => {
      const newTotalBets = prev.totalBets + betNum;
      const newTotalWins = prev.totalWins + winNum;
      const newSpinsCount = prev.spinsCount + 1;
      const newGgr = newTotalBets - newTotalWins;
      const newActualRtp = newTotalBets > 0 ? (newTotalWins / newTotalBets) * 100 : 0;
      return {
        ...prev,
        totalBets: newTotalBets,
        totalWins: newTotalWins,
        spinsCount: newSpinsCount,
        ggr: newGgr,
        actualRtp: parseFloat(newActualRtp.toFixed(2))
      };
    });

    setGameTables(prev => prev.map((tbl, idx) => {
      const isMatch = tableCode ? tbl.tableCode === tableCode : idx === 0;
      if (isMatch) {
        return {
          ...tbl,
          totalSpins: tbl.totalSpins + 1,
          totalWagered: tbl.totalWagered + betNum,
          totalPaid: tbl.totalPaid + winNum
        };
      }
      return tbl;
    }));

    if (user && user.role !== 'Admin') {
      setUsersDirectory(prev => prev.map(u => {
        if (u.email?.toLowerCase() === user.email?.toLowerCase() || u.gamerTag === user.gamerTag) {
          return {
            ...u,
            points: balanceAfter,
            totalWagered: (u.totalWagered || 0) + betNum,
            totalWon: (u.totalWon || 0) + winNum,
            totalSpun: (u.totalSpun || 0) + betNum,
            spinsCount: (u.spinsCount || 0) + 1,
            lastActive: 'Online Now'
          };
        }
        return u;
      }));
    }
  }, [user]);

  /**
   * 1. Start Spin: Validates limits & balance, debits bet, determines server CSPRNG outcome.
   * Returns the server result object for animation synchronization.
   */
  const startSpin = useCallback(() => {
    if (!user) {
      setActiveModal('auth_prompt');
      return null;
    }

    if (isSpinning) return null;

    if (limits.selfExcluded) {
      alert('Your account is in Self-Exclusion mode. Play is suspended.');
      return null;
    }
    if (limits.coolOffUntil && Date.now() < limits.coolOffUntil) {
      alert('Account in cool-off period until ' + new Date(limits.coolOffUntil).toLocaleTimeString());
      return null;
    }

    if (balance < bet) {
      if (balance < ALLOWED_BETS[0]) {
        refillBalance(10000);
      } else {
        setActiveModal('wallet');
      }
      return null;
    }

    // Deduct bet from balance (BET_DEBIT) and route 20% to owner / 80% to pool
    const balAfterBet = balance - bet;
    setBalance(balAfterBet);
    setIsSpinning(true);
    processBetHouseSplit(bet);

    // Cryptographic server-authoritative outcome before animation starts
    const todayBlocked = normalizeDateList(dailyFeasibility.noWinDates).includes(getTodayDateString());
    const rawResult = executeSpin(bet, gameVersion);
    const result = todayBlocked
      ? { ...rawResult, win: 0, isWin: false, multiplier: 1, winPattern: 'No win' }
      : rawResult;
    setLastSpinId(result.spinId);
    setLastSpinResult(result);

    const timestampStr = new Date().toLocaleTimeString();
    const debitTx = {
      id: `tx_${Date.now()}_debit`,
      type: 'BET_DEBIT',
      amount: bet,
      balanceAfter: balAfterBet,
      ref: `SPIN_${result.spinId}`,
      timestamp: timestampStr
    };

    return { result, debitTx, balAfterBet };
  }, [user, balance, bet, isSpinning, limits, gameVersion, dailyFeasibility.noWinDates, refillBalance, processBetHouseSplit, setActiveModal]);

  /**
   * 2. Complete Spin: Called when reel animation finishes.
   * Credits winnings, updates ledger, statistics, history, and auto-spin tracker.
   */
  const completeSpin = useCallback((result, debitTx, balAfterBet) => {
    let finalBalance = balAfterBet;
    let winTx = null;
    const timestampStr = new Date().toLocaleTimeString();

    if (result.isWin && result.win > 0) {
      finalBalance = balAfterBet + result.win;
      setBalance(finalBalance);
      setLastWin(result.win);
      recordSpinPayout(result.win);
      slotAudio.playWinSound(result.multiplier);

      winTx = {
        id: `tx_${Date.now()}_win`,
        type: 'WIN_CREDIT',
        amount: result.win,
        balanceAfter: finalBalance,
        ref: `WIN_${result.spinId} (${result.multiplier}×)`,
        timestamp: timestampStr
      };
    } else {
      setLastWin(0);
    }

    setStops(result.stops);
    setIsSpinning(false);

    // Append to Financial Ledger
    setLedger(prev => [winTx, debitTx, ...prev].filter(Boolean));

    // Update Session Statistics
    setStats(prev => ({
      spins: prev.spins + 1,
      wagered: prev.wagered + bet,
      won: prev.won + result.win,
      hits: prev.hits + (result.isWin ? 1 : 0),
      biggest: Math.max(prev.biggest, result.win)
    }));

    // Append to Spin History Audit Log
    setSpinHistory(prev => [
      {
        ...result,
        balance: finalBalance
      },
      ...prev.slice(0, 99)
    ]);

    // Update Admin Real-time GGR & RTP Metrics
    setAdminMetrics(prev => {
      const newTotalBets = prev.totalBets + bet;
      const newTotalWins = prev.totalWins + result.win;
      const newSpinsCount = prev.spinsCount + 1;
      const newGgr = newTotalBets - newTotalWins;
      const newActualRtp = (newTotalWins / newTotalBets) * 100;
      return {
        totalBets: newTotalBets,
        totalWins: newTotalWins,
        spinsCount: newSpinsCount,
        ggr: newGgr,
        actualRtp: parseFloat(newActualRtp.toFixed(2)),
        bankroll: prev.bankroll
      };
    });

    // Auto-spin Progression
    setAutoSpin(curr => {
      if (!curr.active) return curr;

      if (curr.stopOnWinLimit > 0 && result.win >= curr.stopOnWinLimit) {
        return { ...curr, active: false };
      }

      if (curr.stopOnLossLimit > 0) {
        const totalDrop = curr.startBalance - finalBalance;
        if (totalDrop >= curr.stopOnLossLimit) {
          return { ...curr, active: false };
        }
      }

      const nextCount = curr.spinsRemaining - 1;
      if (nextCount <= 0 || finalBalance < bet) {
        return { ...curr, active: false, spinsRemaining: 0 };
      }

      return { ...curr, spinsRemaining: nextCount };
    });

    return finalBalance;
  }, [bet, recordSpinPayout]);

  // Start auto-spin with limits
  const startAutoSpin = useCallback((count, stopOnWin = 0, stopOnLoss = 0) => {
    const qty = Math.min(500, Math.max(1, Number(count) || 10));
    setAutoSpin({
      active: true,
      spinsRemaining: qty,
      stopOnWinLimit: Number(stopOnWin) || 0,
      stopOnLossLimit: Number(stopOnLoss) || 0,
      startBalance: balance,
      totalWon: 0
    });
    setActiveModal(null);
  }, [balance]);

  const stopAutoSpin = useCallback(() => {
    setAutoSpin(curr => ({ ...curr, active: false, spinsRemaining: 0 }));
  }, []);

  const updateFreeSpinsQuantity = useCallback((qty) => {
    const num = Math.min(100, Math.max(1, Math.round(Number(qty) || 15)));
    setFreeSpinsQuantity(num);
    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/game/free-spins-qty', {
        method: 'PATCH',
        token,
        body: { quantity: num }
      });
    }
    return num;
  }, [token]);

  /**
   * Server-authoritative 3x3 spin via Node/MongoDB API (returns null if offline so client fallback runs)
   */
  const executeServerSpin = useCallback(async ({ betAmount, isFreeSpin = false, multiplier = 1, gameId = 'pinata-wins', tableCode = 'TBL-01' }) => {
    if (!token || token.startsWith('mock_token_')) return null;
    const res = await apiFetch('/game/spin', {
      method: 'POST',
      token,
      body: { bet: betAmount, isFreeSpin, multiplier, gameId, tableCode }
    });
    if (res.offline || !res.ok || !res.data?.success) return null;
    return res.data;
  }, [token]);

  const executeServerCardPlay = useCallback(async ({ betAmount, gameId, tableCode, action = 'play', choice = '', holds = [], handToken = null }) => {
    if (!token || token.startsWith('mock_token_')) return null;
    const res = await apiFetch('/game/card-play', {
      method: 'POST',
      token,
      body: { bet: betAmount, gameId, tableCode, action, choice, holds, handToken }
    });
    if (res.offline || !res.ok || !res.data?.success) return null;
    return res.data;
  }, [token]);

  const applyServerSpinResult = useCallback((data, betAmount, isFreeSpin) => {
    if (!data) return;
    if (!isFreeSpin) {
      setBalance(data.balanceAfter);
      if (data.turnover) setTurnover(data.turnover);
      setStats((prev) => ({
        spins: prev.spins + 1,
        wagered: prev.wagered + betAmount,
        won: prev.won + (data.winAmount || 0),
        hits: prev.hits + (data.winAmount > 0 ? 1 : 0),
        biggest: Math.max(prev.biggest, data.winAmount || 0)
      }));
    } else {
      setStats((prev) => ({ ...prev, spins: prev.spins + 1 }));
    }
    if (data.spinRecord) {
      setSpinHistory((prev) => [data.spinRecord, ...prev.slice(0, 99)]);
    }
  }, []);

  const collectServerFreeSpins = useCallback((totalWon) => {
    if (!token || token.startsWith('mock_token_') || totalWon <= 0) return;
    apiFetch('/game/free-spins/collect', {
      method: 'POST',
      token,
      body: { totalWon }
    });
  }, [token]);

  /**
   * Change Daily Winning Feasibility (Requirement 12)
   */
  const updateDailyFeasibility = useCallback((newRtp) => {
    const rtpNum = Math.min(99, Math.max(50, Number(newRtp) || 85));
    setDailyFeasibility(prev => ({
      ...prev,
      customRtp: rtpNum,
      effectiveRtp: rtpNum
    }));
    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/admin/settings/feasibility', {
        method: 'PATCH',
        token,
        body: { rtp: rtpNum }
      });
    }
  }, [token]);

  /**
   * Change Winning Feasibility for any particular day of the week (Requirement 12)
   */
  const updateScheduleForDay = useCallback((dayName, newRtp) => {
    const rtpNum = Math.min(99, Math.max(50, Number(newRtp) || 85));
    setDailySchedule(prev => ({
      ...prev,
      [dayName]: {
        ...(prev[dayName] || {}),
        baseRtp: rtpNum
      }
    }));
    if (dayName === getTodayDayName()) {
      setDailyFeasibility(prev => ({
        ...prev,
        baseRtp: rtpNum,
        customRtp: rtpNum,
        effectiveRtp: rtpNum
      }));
    }
    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/admin/settings/feasibility', {
        method: 'PATCH',
        token,
        body: { dayName, rtp: rtpNum }
      });
    }
  }, [token]);

  const isNoWinToday = useMemo(() => {
    const todayDate = getTodayDateString();
    return normalizeDateList(dailyFeasibility.noWinDates).includes(todayDate);
  }, [dailyFeasibility.noWinDates]);

  const updateNoWinDates = useCallback((action, dateStr) => {
    let nextDates = [];
    setDailyFeasibility((prev) => {
      const current = normalizeDateList(prev?.noWinDates);
      if (action === 'add' && dateStr) {
        nextDates = normalizeDateList([...current, dateStr]);
      } else if (action === 'remove' && dateStr) {
        nextDates = current.filter((d) => d !== String(dateStr).trim());
      } else if (action === 'clear') {
        nextDates = [];
      } else {
        nextDates = current;
      }
      const todayDate = getTodayDateString();
      return {
        ...prev,
        todayDate,
        noWinDates: nextDates,
        isNoWinToday: nextDates.includes(todayDate)
      };
    });

    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/admin/settings/no-win-dates', {
        method: 'PATCH',
        token,
        body: { action, date: dateStr }
      }).then((res) => {
        if (res.ok && res.data?.dailyFeasibility) {
          setDailyFeasibility((prev) => ({ ...prev, ...res.data.dailyFeasibility }));
        }
      });
    }
  }, [token]);

  const addNoWinDate = useCallback((dateStr) => {
    const normalized = normalizeDateList([dateStr]);
    if (normalized.length === 0) return false;
    updateNoWinDates('add', normalized[0]);
    return true;
  }, [updateNoWinDates]);

  const removeNoWinDate = useCallback((dateStr) => {
    updateNoWinDates('remove', dateStr);
  }, [updateNoWinDates]);

  const clearNoWinDates = useCallback(() => {
    updateNoWinDates('clear');
  }, [updateNoWinDates]);

  /**
   * Simulate 5 concurrent players spinning in a day (Requirement 13):
   * 20% of every bet goes directly to Owner's Account; 80% revolves across all 5 users' wins & losses.
   */
  const simulateMultiUserPoolRound = useCallback((betPerUser = 500) => {
    const activeFive = usersDirectory.slice(0, 5);
    if (activeFive.length === 0) return { success: false, msg: 'No active users available.' };

    const betAmt = Math.max(10, Number(betPerUser) || 500);
    let totalOwnerAdd = 0;
    let totalPoolAdd = 0;
    let totalWinsAdd = 0;

    const updatedPlayers = activeFive.map((player) => {
      const { ownerCut, poolCut } = splitBetForOwnerAndPool(betAmt);
      totalOwnerAdd += ownerCut;
      totalPoolAdd += poolCut;

      // Win chance scaled by today's feasibility (0% when No-Win Date is active)
      const winChance = isNoWinToday ? 0 : Math.max(0.15, Math.min(0.65, (dailyFeasibility.effectiveRtp || 85) / 170));
      const didWin = !isNoWinToday && Math.random() < winChance;
      const winAmt = didWin ? Math.round(betAmt * (1 + Math.random() * 1.6)) : 0;
      totalWinsAdd += winAmt;

      return {
        ...player,
        points: Math.max(0, (player.points || 0) - betAmt + winAmt),
        totalWagered: (player.totalWagered || 0) + betAmt,
        totalWon: (player.totalWon || 0) + winAmt,
        totalSpun: (player.totalSpun || 0) + betAmt,
        spinsCount: (player.spinsCount || 0) + 1
      };
    });

    setUsersDirectory(prev =>
      prev.map(u => updatedPlayers.find(up => up.id === u.id) || u)
    );

    setOwnerVault(prev => ({
      ...prev,
      balance: prev.balance + totalOwnerAdd,
      totalCutEarned: prev.totalCutEarned + totalOwnerAdd
    }));

    setRevolvingPool(prev => ({
      ...prev,
      activePlayersCount: activeFive.length,
      balance: Math.max(0, prev.balance + totalPoolAdd - totalWinsAdd),
      totalWinsDistributed: prev.totalWinsDistributed + totalWinsAdd
    }));

    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/admin/pool/simulate-round', {
        method: 'POST',
        token,
        body: { betPerUser: betAmt }
      }).then((res) => {
        if (res.ok && res.data?.success) {
          if (res.data.ownerVault) setOwnerVault(res.data.ownerVault);
          if (res.data.revolvingPool) setRevolvingPool(res.data.revolvingPool);
          syncFromBackend();
        }
      });
    }

    return {
      success: true,
      msg: `5-user round: +${formatCoins(totalOwnerAdd)} (30%) to Owner Vault, +${formatCoins(totalPoolAdd)} (70%) to Revolving Pool, ${formatCoins(totalWinsAdd)} paid in wins.`
    };
  }, [usersDirectory, dailyFeasibility.effectiveRtp, isNoWinToday, token, syncFromBackend]);

  /**
   * Process Client Payment & Award Points (Requirement 11)
   * Points are awarded immediately by client when payment is done.
   * Also updates initialDeposit turnover requirement (Requirement 14).
   */
  const processClientPayment = useCallback((paymentData) => {
    const amount = typeof paymentData === 'object' ? Number(paymentData?.amount) : Number(paymentData);
    if (amount <= 0 || isNaN(amount)) return { success: false, msg: 'Invalid payment amount' };

    const paymentMethod = (typeof paymentData === 'object' && paymentData?.paymentMethod) || 'Instant Gateway';
    const txnRef = (typeof paymentData === 'object' && paymentData?.transactionRef) || `TXN_${Date.now().toString().slice(-6)}`;

    // Add points to balance immediately on client
    setBalance(prev => prev + amount);

    // Increase initial deposit requirement: User must spin all initially inserted amount before withdrawal
    setTurnover(prev => {
      const nextDep = prev.initialDeposit + amount;
      return {
        ...prev,
        initialDeposit: nextDep,
        isTurnoverMet: prev.totalSpun >= nextDep
      };
    });

    // Append to Financial Ledger
    setLedger(prev => [
      {
        id: `tx_${Date.now()}_pay`,
        playerName: user?.gamerTag || 'Player',
        type: 'DEPOSIT',
        amount,
        balanceAfter: balance + amount,
        ref: `${paymentMethod.toUpperCase()} (${txnRef})`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (user && user.role !== 'Admin') {
      setUsersDirectory(prev => prev.map(u => {
        if (u.email?.toLowerCase() === user.email?.toLowerCase() || u.gamerTag === user.gamerTag) {
          return {
            ...u,
            initialDeposit: (u.initialDeposit || 0) + amount
          };
        }
        return u;
      }));
    }

    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/wallet/deposit', {
        method: 'POST',
        token,
        body: { amount, paymentMethod, transactionRef: txnRef }
      }).then((res) => {
        if (res.ok && res.data?.success) {
          setBalance(res.data.balance);
          if (res.data.turnover) setTurnover(res.data.turnover);
        }
      });
    }

    return {
      success: true,
      amount,
      txnRef,
      msg: `Payment confirmed! ${formatCoins(amount)} points successfully credited to your wallet.`
    };
  }, [balance, user, token]);

  // Backwards compatible deposit alias
  const deposit = useCallback((amountOrData) => {
    return processClientPayment(amountOrData);
  }, [processClientPayment]);

  /**
   * Two-Step Withdrawal Request (Requirements 14 & 15)
   * 1. First check the spin amount: turnover.totalSpun >= turnover.initialDeposit
   * 2. Second approval from owner: request created with PENDING_OWNER_APPROVAL
   */
  const requestWithdrawal = useCallback((amount) => {
    const num = Number(amount);
    if (num <= 0 || isNaN(num)) return { success: false, msg: 'Please enter a valid withdrawal amount.' };

    if (kyc.status !== 'Verified') {
      return { success: false, msg: 'Withdrawal requires 18+ Verified KYC status.' };
    }

    if (balance < num) {
      return { success: false, msg: `Insufficient wallet balance (${formatCoins(balance)} coins available).` };
    }

    // Requirement 14 & 15: First check the spin amount!
    if (turnover.totalSpun < turnover.initialDeposit) {
      const remaining = turnover.initialDeposit - turnover.totalSpun;
      return {
        success: false,
        msg: `Turnover requirement not met: You must spin all your initially inserted amount (${formatCoins(turnover.initialDeposit)} coins) before requesting a withdrawal. You still need to spin ${formatCoins(remaining)} coins.`
      };
    }

    // Step 2: Deduct into pending withdrawal escrow awaiting Owner Approval
    const newBal = balance - num;
    setBalance(newBal);

    const reqId = `wd_req_${Date.now()}`;
    const newWithdrawal = {
      id: reqId,
      gamerTag: user?.gamerTag || 'Player',
      amount: num,
      initialDeposit: turnover.initialDeposit,
      totalSpun: turnover.totalSpun,
      status: 'PENDING_OWNER_APPROVAL',
      requestedAt: new Date().toLocaleTimeString(),
      reviewedAt: null,
      ownerNote: ''
    };

    setWithdrawals(prev => [newWithdrawal, ...prev]);

    setLedger(prev => [
      {
        id: `tx_${Date.now()}_wd_req`,
        playerName: user?.gamerTag || 'Player',
        type: 'WITHDRAW',
        amount: num,
        balanceAfter: newBal,
        ref: `WITHDRAW_PENDING_APPROVAL (${reqId})`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/wallet/withdraw', {
        method: 'POST',
        token,
        body: { amount: num }
      }).then((res) => {
        if (res.ok && res.data?.success) {
          syncFromBackend();
        }
      });
    }

    return {
      success: true,
      msg: `Withdrawal request for ${formatCoins(num)} coins submitted! Now awaiting Owner Approval.`,
      requestId: reqId
    };
  }, [balance, kyc.status, turnover, user, token, syncFromBackend]);

  // Backwards compatible withdraw alias
  const withdraw = useCallback((amount) => {
    return requestWithdrawal(amount);
  }, [requestWithdrawal]);

  /**
   * Owner Approval Actions (Requirement 15)
   */
  const approveWithdrawal = useCallback((requestId) => {
    const target = withdrawals.find(w => w.id === requestId);
    if (!target) return { success: false, msg: 'Request not found' };
    if (target.status !== 'PENDING_OWNER_APPROVAL') {
      return { success: false, msg: `Request is already ${target.status}` };
    }

    setWithdrawals(prev => prev.map(w => {
      if (w.id === requestId) {
        return {
          ...w,
          status: 'APPROVED',
          reviewedAt: new Date().toLocaleTimeString(),
          ownerNote: 'Approved by Owner'
        };
      }
      return w;
    }));

    setUsersDirectory(prev => prev.map(u => {
      if (u.gamerTag === target.gamerTag) {
        return {
          ...u,
          withdrawn: (u.withdrawn || 0) + target.amount
        };
      }
      return u;
    }));

    setLedger(prev => [
      {
        id: `tx_${Date.now()}_wd_app`,
        playerName: target.gamerTag || 'Player',
        type: 'WITHDRAW',
        amount: target.amount,
        balanceAfter: balance,
        ref: `OWNER_APPROVED_DISPATCHED (${requestId})`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/withdrawals/${requestId}/approve`, {
        method: 'POST',
        token
      }).then((res) => {
        if (res.ok && res.data?.success) syncFromBackend();
      });
    }

    return {
      success: true,
      msg: `Withdrawal ${requestId} for ${formatCoins(target.amount)} coins APPROVED by Owner and dispatched!`
    };
  }, [withdrawals, balance, token, syncFromBackend]);

  const rejectWithdrawal = useCallback((requestId, reason = 'Administrative review') => {
    const target = withdrawals.find(w => w.id === requestId);
    if (!target) return { success: false, msg: 'Request not found' };
    if (target.status !== 'PENDING_OWNER_APPROVAL') {
      return { success: false, msg: `Request is already ${target.status}` };
    }

    // Refund coins back to player balance
    setBalance(prev => prev + target.amount);

    setWithdrawals(prev => prev.map(w => {
      if (w.id === requestId) {
        return {
          ...w,
          status: 'REJECTED',
          reviewedAt: new Date().toLocaleTimeString(),
          ownerNote: reason
        };
      }
      return w;
    }));

    setLedger(prev => [
      {
        id: `tx_${Date.now()}_wd_ref`,
        playerName: target.gamerTag || 'Player',
        type: 'DEPOSIT',
        amount: target.amount,
        balanceAfter: balance + target.amount,
        ref: `OWNER_REJECTED_REFUND (${requestId}): ${reason}`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/withdrawals/${requestId}/reject`, {
        method: 'POST',
        token,
        body: { reason }
      }).then((res) => {
        if (res.ok && res.data?.success) syncFromBackend();
      });
    }

    return {
      success: true,
      msg: `Withdrawal ${requestId} rejected. ${formatCoins(target.amount)} coins refunded to player balance.`
    };
  }, [withdrawals, balance, token, syncFromBackend]);

  /**
   * Admin Payment QR Upload & Manual QR Deposit Approval (Spec Section 4.1)
   */
  const updateDepositQr = useCallback(async ({ imageDataUrl, upiId, note }) => {
    const nextQr = {
      imageDataUrl: typeof imageDataUrl === 'string' ? imageDataUrl : depositQr.imageDataUrl,
      upiId: typeof upiId === 'string' ? upiId.trim() : depositQr.upiId,
      note: typeof note === 'string' ? note.trim() : depositQr.note,
      updatedAt: new Date().toLocaleString()
    };
    setDepositQr(nextQr);

    if (token && !token.startsWith('mock_token_')) {
      const res = await apiFetch('/admin/settings/deposit-qr', {
        method: 'PATCH',
        token,
        body: nextQr
      });
      if (res.ok && res.data?.depositQr) {
        setDepositQr(res.data.depositQr);
      } else if (!res.ok) {
        return { success: false, msg: res.data?.message || 'Failed to save QR settings to server.' };
      }
    }
    return { success: true, msg: 'Payment QR code saved! Players will now see this QR when adding money.' };
  }, [depositQr, token]);

  const submitQrDepositRequest = useCallback(async ({ amount, paymentMethod = 'QR_UPI', transactionRef = '' }) => {
    const amt = Number(amount);
    if (!amt || isNaN(amt) || amt <= 0) {
      return { success: false, msg: 'Please enter a valid deposit amount.' };
    }
    const cleanRef = String(transactionRef || '').trim() || `UTR_${Date.now().toString().slice(-6)}`;
    const reqId = `dep_req_${Date.now()}_${Math.floor(100 + Math.random() * 900)}`;

    const localReq = {
      id: reqId,
      requestId: reqId,
      userId: user?.id || null,
      gamerTag: user?.gamerTag || 'Player',
      phone: user?.phone || '',
      amount: amt,
      creditedAmount: 0,
      paymentMethod: String(paymentMethod || 'QR_UPI').toUpperCase(),
      transactionRef: cleanRef,
      status: 'PENDING_ADMIN_CREDIT',
      requestedAt: new Date().toLocaleTimeString(),
      reviewedAt: null,
      adminNote: ''
    };

    if (token && !token.startsWith('mock_token_')) {
      const res = await apiFetch('/wallet/deposit-request', {
        method: 'POST',
        token,
        body: { amount: amt, paymentMethod, transactionRef: cleanRef }
      });
      if (res.ok && res.data?.depositRequest) {
        const srv = res.data.depositRequest;
        const normalized = { ...srv, id: srv.requestId || srv._id };
        setDepositRequests((prev) => [normalized, ...prev]);
        return {
          success: true,
          depositRequest: normalized,
          msg: res.data.message || `QR payment request submitted! Admin will manually credit ${formatCoins(amt)} points after verifying payment.`
        };
      }
      if (!res.offline && !res.ok) {
        return { success: false, msg: res.data?.message || 'Could not submit deposit request.' };
      }
    }

    setDepositRequests((prev) => [localReq, ...prev]);
    return {
      success: true,
      depositRequest: localReq,
      msg: `QR payment request (${cleanRef}) submitted! Admin will verify your payment and manually credit ${formatCoins(amt)} points.`
    };
  }, [user, token]);

  const approveDepositRequest = useCallback((requestId, customAmount, adminNote = '') => {
    const target = depositRequests.find((r) => (r.requestId || r.id) === requestId);
    if (!target) return { success: false, msg: 'Deposit request not found.' };
    if (target.status !== 'PENDING_ADMIN_CREDIT') {
      return { success: false, msg: `Deposit request is already ${target.status}.` };
    }

    const numCustom = Number(customAmount);
    const creditAmt = !isNaN(numCustom) && numCustom > 0 ? Math.round(numCustom) : target.amount;
    const noteText = String(adminNote || '').trim() || 'QR Payment Verified & Credited by Admin';

    setDepositRequests((prev) =>
      prev.map((r) => {
        if ((r.requestId || r.id) === requestId) {
          return {
            ...r,
            status: 'CREDITED',
            creditedAmount: creditAmt,
            reviewedAt: new Date().toLocaleTimeString(),
            adminNote: noteText
          };
        }
        return r;
      })
    );

    const targetDirUser = usersDirectory.find(
      (u) =>
        (target.userId && String(u.id) === String(target.userId)) ||
        (target.gamerTag && u.gamerTag === target.gamerTag)
    );

    if (targetDirUser) {
      setUsersDirectory((prev) =>
        prev.map((u) =>
          u.id === targetDirUser.id
            ? {
                ...u,
                points: (u.points || 0) + creditAmt,
                initialDeposit: (u.initialDeposit || 0) + creditAmt
              }
            : u
        )
      );
    }

    if (user && (user.gamerTag === target.gamerTag || (target.userId && String(user.id) === String(target.userId)))) {
      setBalance((prev) => prev + creditAmt);
      setTurnover((prev) => {
        const nextDep = prev.initialDeposit + creditAmt;
        return {
          ...prev,
          initialDeposit: nextDep,
          isTurnoverMet: prev.totalSpun >= nextDep
        };
      });
    }

    const balanceAfterEst = targetDirUser ? (targetDirUser.points || 0) + creditAmt : balance + creditAmt;
    const refSuffix = target.transactionRef ? ` / ${target.transactionRef}` : '';
    setLedger((prev) => [
      {
        id: `tx_${Date.now()}_qr_dep`,
        playerName: target.gamerTag || 'Player',
        type: 'DEPOSIT',
        amount: creditAmt,
        balanceAfter: balanceAfterEst,
        ref: `QR_CREDITED (${requestId}${refSuffix})`,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/deposits/${requestId}/credit`, {
        method: 'POST',
        token,
        body: { amount: creditAmt, adminNote: noteText }
      }).then((res) => {
        if (res.ok && res.data?.success) syncFromBackend();
      });
    }

    return {
      success: true,
      msg: `Verified & manually credited ${formatCoins(creditAmt)} points to ${target.gamerTag}!`
    };
  }, [depositRequests, usersDirectory, user, balance, token, syncFromBackend]);

  const rejectDepositRequest = useCallback((requestId, reason = 'QR Payment Not Verified') => {
    const target = depositRequests.find((r) => (r.requestId || r.id) === requestId);
    if (!target) return { success: false, msg: 'Deposit request not found.' };
    if (target.status !== 'PENDING_ADMIN_CREDIT') {
      return { success: false, msg: `Deposit request is already ${target.status}.` };
    }

    setDepositRequests((prev) =>
      prev.map((r) => {
        if ((r.requestId || r.id) === requestId) {
          return {
            ...r,
            status: 'REJECTED',
            reviewedAt: new Date().toLocaleTimeString(),
            adminNote: reason
          };
        }
        return r;
      })
    );

    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/deposits/${requestId}/reject`, {
        method: 'POST',
        token,
        body: { reason }
      }).then((res) => {
        if (res.ok && res.data?.success) syncFromBackend();
      });
    }

    return {
      success: true,
      msg: `Deposit request ${requestId} rejected.`
    };
  }, [depositRequests, token, syncFromBackend]);

  const updateOtpGateway = useCallback(async (cfg) => {
    const next = { ...otpGateway, ...(cfg || {}), updatedAt: new Date().toLocaleString() };
    setOtpGateway(next);
    if (token && !token.startsWith('mock_token_')) {
      const res = await apiFetch('/admin/settings/otp-gateway', {
        method: 'PATCH',
        token,
        body: next
      });
      if (res.ok && res.data?.otpGateway) {
        setOtpGateway((prev) => ({ ...prev, ...res.data.otpGateway }));
        return { success: true, msg: res.data.message || 'Free OTP tool saved.' };
      }
      if (!res.offline && !res.ok) {
        return { success: false, msg: res.data?.message || 'Failed to save OTP tool settings.' };
      }
    }
    return { success: true, msg: `Free OTP tool saved (${next.activeProvider}).` };
  }, [otpGateway, token]);

  const testOtpGateway = useCallback(async (phone) => {
    if (!token || token.startsWith('mock_token_')) {
      const code = String(Math.floor(100000 + Math.random() * 900000));
      return {
        success: true,
        smsSent: false,
        provider: otpGateway.activeProvider || 'instant-otp',
        testOtp: code,
        message: `Local preview OTP generated: ${code}`
      };
    }
    const res = await apiFetch('/admin/settings/otp-gateway/test', {
      method: 'POST',
      token,
      body: { phone }
    });
    if (res.ok && res.data?.success) return res.data;
    return { success: false, message: res.data?.message || 'Failed to send test OTP.' };
  }, [otpGateway.activeProvider, token]);

  /**
   * Admin Actions: Adjust User Points, Toggle User Status/KYC, Toggle Game Table Status
   */
  const adminAdjustUserPoints = useCallback((userId, delta, reason = 'Admin Adjustment') => {
    const num = Number(delta) || 0;
    if (num === 0) return { success: false, msg: 'Enter a non-zero points amount.' };

    const target = syncedUsersDirectory.find(u => u.id === userId);
    if (!target) return { success: false, msg: 'Player not found.' };

    const targetTag = target.gamerTag;
    const nextPoints = Math.max(0, (target.points || 0) + num);

    setUsersDirectory(prev => {
      const exists = prev.some(u => u.id === userId);
      if (exists) {
        return prev.map(u => (u.id === userId ? { ...u, points: nextPoints } : u));
      }
      return [{ ...target, points: nextPoints }, ...prev];
    });

    // If adjusting the currently active user, also update live wallet balance
    if (user && (target.email?.toLowerCase() === user.email?.toLowerCase() || target.gamerTag === user.gamerTag)) {
      setBalance(prev => Math.max(0, prev + num));
    }

    setLedger(prev => [
      {
        id: `tx_${Date.now()}_admin`,
        playerName: targetTag,
        type: num > 0 ? 'ADMIN_CREDIT' : 'ADMIN_DEBIT',
        amount: Math.abs(num),
        balanceAfter: nextPoints,
        ref: reason,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/users/${userId}/points`, {
        method: 'PATCH',
        token,
        body: { delta: num, reason }
      });
    }

    return {
      success: true,
      msg: `${num > 0 ? 'Added' : 'Deducted'} ${formatCoins(Math.abs(num))} points ${num > 0 ? 'to' : 'from'} ${targetTag}.`
    };
  }, [user, syncedUsersDirectory, token]);

  const adminToggleUserStatus = useCallback((userId) => {
    setUsersDirectory(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' };
      }
      return u;
    }));
    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/users/${userId}/status`, { method: 'PATCH', token });
    }
  }, [token]);

  const adminToggleUserKyc = useCallback((userId) => {
    setUsersDirectory(prev => prev.map(u => {
      if (u.id === userId) {
        return { ...u, kycStatus: u.kycStatus === 'Verified' ? 'Pending' : 'Verified' };
      }
      return u;
    }));
    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/users/${userId}/kyc`, { method: 'PATCH', token });
    }
  }, [token]);

  const adminToggleGameTableStatus = useCallback((tableId) => {
    setGameTables(prev => prev.map(tbl => {
      if (tbl.id === tableId) {
        return { ...tbl, status: tbl.status === 'Active' ? 'Paused' : 'Active' };
      }
      return tbl;
    }));
    if (token && !token.startsWith('mock_token_')) {
      apiFetch(`/admin/tables/${tableId}/status`, { method: 'PATCH', token });
    }
  }, [token]);

  const adminAddUser = useCallback(({ gamerTag, email, points = 10000, avatar = '🐾' }) => {
    if (!gamerTag || !email) return { success: false, msg: 'GamerTag and email are required.' };
    const newEntry = {
      id: `user_${Date.now()}`,
      gamerTag: gamerTag.trim(),
      email: email.trim().toLowerCase(),
      avatar,
      level: 1,
      rank: 'Player',
      points: Math.max(0, Number(points) || 0),
      initialDeposit: Math.max(0, Number(points) || 0),
      totalSpun: 0,
      totalWagered: 0,
      totalWon: 0,
      withdrawn: 0,
      spinsCount: 0,
      kycStatus: 'Verified',
      status: 'Active',
      currentGame: 'Lobby',
      lastActive: 'Just Added'
    };
    setUsersDirectory(prev => [newEntry, ...prev]);
    if (token && !token.startsWith('mock_token_')) {
      apiFetch('/admin/users', {
        method: 'POST',
        token,
        body: { gamerTag, email, points, avatar }
      }).then((res) => {
        if (res.ok && res.data?.success) syncFromBackend();
      });
    }
    return { success: true, msg: `Added player ${newEntry.gamerTag} with ${formatCoins(newEntry.points)} points.` };
  }, [token, syncFromBackend]);

  // Compute 3 visible rows on each reel
  const getVisibleReels = () => {
    return stops.map(stopIndex => {
      const top = (stopIndex - 1 + 32) % 32;
      const center = stopIndex;
      const bottom = (stopIndex + 1) % 32;
      return [STRIP[top], STRIP[center], STRIP[bottom]];
    });
  };

  return (
    <SlotGameContext.Provider
      value={{
        balance,
        bet,
        lastWin,
        lastSpinId,
        lastSpinResult,
        stops,
        isSpinning,
        stats,
        gameVersion,
        setGameVersion,
        visibleReels: getVisibleReels(),
        autoSpin,
        setAutoSpin,
        freeSpinsQuantity,
        updateFreeSpinsQuantity,
        executeServerSpin,
        executeServerCardPlay,
        applyServerSpinResult,
        collectServerFreeSpins,
        syncFromBackend,
        spinHistory,
        ledger,
        limits,
        setLimits,
        kyc,
        setKyc,
        currentRoom,
        setCurrentRoom,
        adminMetrics,
        setAdminMetrics,
        ownerVault,
        setOwnerVault,
        revolvingPool,
        setRevolvingPool,
        turnover,
        setTurnover,
        dailyFeasibility,
        setDailyFeasibility,
        isNoWinToday,
        addNoWinDate,
        removeNoWinDate,
        clearNoWinDates,
        dailySchedule,
        updateScheduleForDay,
        simulateMultiUserPoolRound,
        withdrawals,
        setWithdrawals,
        depositQr,
        setDepositQr,
        depositRequests,
        setDepositRequests,
        updateDepositQr,
        submitQrDepositRequest,
        approveDepositRequest,
        rejectDepositRequest,
        otpGateway,
        updateOtpGateway,
        testOtpGateway,
        processBetHouseSplit,
        recordSpinPayout,
        recordPinataSpin,
        usersDirectory: syncedUsersDirectory,
        setUsersDirectory,
        gameTables,
        setGameTables,
        adminAdjustUserPoints,
        adminToggleUserStatus,
        adminToggleUserKyc,
        adminToggleGameTableStatus,
        adminAddUser,
        updateDailyFeasibility,
        processClientPayment,
        requestWithdrawal,
        approveWithdrawal,
        rejectWithdrawal,
        activeGameId,
        setActiveGameId,
        isGameOpen,
        setIsGameOpen,
        openGame,
        closeGame,
        pendingAdGameId,
        completeGameLaunchAfterAd,
        cancelGameLaunchAd,
        headerLionActive,
        setHeaderLionActive,
        lionPounceTrigger,
        triggerHeaderLionPounce,
        activeModal,
        setActiveModal,
        soundMuted,
        toggleSound,
        changeBet,
        setMaxBet,
        startSpin,
        completeSpin,
        startAutoSpin,
        stopAutoSpin,
        refillBalance,
        adjustBalance,
        deposit,
        withdraw,
        allowedBets: ALLOWED_BETS
      }}
    >
      {children}
    </SlotGameContext.Provider>
  );
}

export function useSlotGame() {
  const context = useContext(SlotGameContext);
  if (!context) {
    throw new Error('useSlotGame must be used within a SlotGameProvider');
  }
  return context;
}
