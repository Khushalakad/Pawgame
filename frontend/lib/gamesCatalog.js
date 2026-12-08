/**
 * Games Catalog Registry for 365 Slots / PAWGAME Arcade
 * 35 Themed 3x3 Slot & Card-Spin Games across 5 Universes:
 * - Animals (5) · Birds (6) · Mythic Gods (8) · Hero Legends (8) · Mecha Bots (8)
 * Shares unified 2-3s spin physics, daily winning feasibility, 30%/70% revenue split, and free spins rules.
 */

export function buildReelStrips([s1, s2, s3, s4, s5]) {
  return [
    ['A', s2, s5, s1, s4, s3, 'K', 'SCATTER', 'A', s5, s2, 'WILD', 'Q', s1, s4, 'A', s3, 'K', s5, s2, 'Q', s1, 'A', s3],
    [s1, s4, 'A', s2, s3, 'Q', s5, 'K', s1, 'WILD', s4, 'A', s2, 'SCATTER', s3, s5, 'Q', s1, 'A', s4, s2, 'K', s3, s5],
    ['K', s3, s1, s2, s4, 'A', s5, 'WILD', 'Q', s3, s1, 'SCATTER', s2, 'A', s4, 'K', s5, s3, 'Q', s2, s1, 'A', s4, s5]
  ];
}

const THEME_PALETTES = {
  emeraldGold: {
    card: {
      shell: 'border-amber-400/85 bg-gradient-to-b from-[#004442] via-[#09332f] to-[#03211e] hover:border-amber-300',
      bgCss: 'linear-gradient(180deg, #004442 0%, #09332f 55%, #03211e 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(4,36,33,0.12) 0%, rgba(7,46,41,0.58) 45%, rgba(3,25,23,0.96) 86%)',
      borderHex: 'rgba(251, 191, 36, 0.85)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 32px rgba(251,191,36,0.42)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 48px rgba(251,191,36,0.72)',
      btnBgCss: 'linear-gradient(90deg, #a3e635 0%, #10b981 50%, #16a34a 100%)',
      accentTextHex: '#fcd34d',
      shimmer: 'via-amber-300/20',
      titleText: 'text-amber-300',
      infoBox: 'border-amber-400/30 bg-black/45',
      playBtn: 'border-emerald-300 text-slate-950',
      circleBg: 'from-[#0d4d46] via-[#062e2a] to-[#021917]',
      circleGlow: 'from-amber-400/25',
      waveRing: 'border-amber-300/85 shadow-[0_0_20px_rgba(251,191,36,0.85)]',
      pillIdle: 'bg-amber-950/90 border-amber-400/60 text-amber-300',
      pillActive: 'bg-gradient-to-r from-amber-500 to-rose-500 border-amber-200 text-white'
    },
    inner: {
      pageBg: 'bg-[#09332f]',
      pageBgCss: '#09332f',
      topBar: 'border-amber-400/50 bg-[#003c3b]/95',
      backBtn: 'border-amber-400/50 bg-[#09332f] text-amber-300 hover:bg-emerald-950',
      titlePill: 'text-amber-300 border-amber-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#003c3b] via-[#09332f] to-[#003c3b] border-amber-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(251,191,36,0.4)]',
      cabinetOuterCss: 'linear-gradient(180deg, #003c3b 0%, #09332f 50%, #003c3b 100%)',
      cabinetInner: 'border-amber-500/70 bg-gradient-to-b from-[#042421] via-[#072e29] to-[#031917] shadow-[0_0_50px_rgba(245,158,11,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #042421 0%, #072e29 55%, #031917 100%)',
      cabinetBorderHex: 'rgba(251, 191, 36, 0.75)',
      headerPanel: 'from-amber-950/75 via-[#072c27]/90 to-[#041d1b] border-amber-500/35',
      headerTitle: 'text-amber-300',
      multBadge: 'border-amber-400/60 bg-amber-950/80 text-amber-300',
      reelFrame: 'border-amber-500/45 bg-slate-950',
      winBox: 'border-amber-400/90 bg-gradient-to-b from-amber-950/50 via-[#0b3a33] to-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.3)]',
      winValue: 'text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.85)]',
      spinBtn: 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 border-2 border-amber-200 text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.8)]',
      spinBtnCss: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 50%, #eab308 100%)',
      tabsWrap: 'border-amber-400/35 bg-[#003c3b]/90',
      tabsPanel: 'border-amber-400/50 bg-[#003c3b]/95',
      tabsNav: 'bg-[#09332f] border-amber-400/30',
      tabsActive: 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 text-slate-950',
      flags: ['#f59e0b', '#ec4899', '#06b6d4', '#10b981', '#eab308']
    }
  },
  crimsonPink: {
    card: {
      shell: 'border-rose-400/85 bg-gradient-to-b from-[#6b0f2b] via-[#4a0920] to-[#260410] hover:border-pink-300',
      bgCss: 'linear-gradient(180deg, #6b0f2b 0%, #4a0920 55%, #260410 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(76,5,25,0.12) 0%, rgba(74,9,32,0.58) 45%, rgba(30,3,13,0.96) 86%)',
      borderHex: 'rgba(251, 113, 133, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(244,63,94,0.45)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(251,113,133,0.75)',
      btnBgCss: 'linear-gradient(90deg, #fb7185 0%, #ec4899 50%, #d946ef 100%)',
      accentTextHex: '#fbcfe8',
      shimmer: 'via-pink-300/20',
      titleText: 'text-pink-200',
      infoBox: 'border-rose-300/30 bg-[#1e030d]/70',
      playBtn: 'border-pink-200 text-white',
      circleBg: 'from-[#881337] via-[#4c0519] to-[#24030c]',
      circleGlow: 'from-pink-400/30',
      waveRing: 'border-pink-300/90 shadow-[0_0_20px_rgba(244,114,182,0.85)]',
      pillIdle: 'bg-rose-950/90 border-pink-400/60 text-pink-200',
      pillActive: 'bg-gradient-to-r from-pink-500 to-amber-400 border-pink-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#2c0615]',
      pageBgCss: '#2c0615',
      topBar: 'border-rose-400/50 bg-[#520a24]/95',
      backBtn: 'border-pink-400/50 bg-[#360718] text-pink-200 hover:bg-rose-950',
      titlePill: 'text-pink-200 border-rose-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#640d2a] via-[#41071b] to-[#580b25] border-rose-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(244,63,94,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #640d2a 0%, #41071b 50%, #580b25 100%)',
      cabinetInner: 'border-rose-400/70 bg-gradient-to-b from-[#330616] via-[#470a20] to-[#1e030d] shadow-[0_0_50px_rgba(244,63,94,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #330616 0%, #470a20 55%, #1e030d 100%)',
      cabinetBorderHex: 'rgba(251, 113, 133, 0.85)',
      headerPanel: 'from-rose-900/75 via-[#3f091d]/90 to-[#240410] border-pink-400/35',
      headerTitle: 'text-pink-200',
      multBadge: 'border-pink-400/60 bg-rose-950/85 text-pink-200',
      reelFrame: 'border-pink-500/45 bg-[#19030b]',
      winBox: 'border-pink-400/90 bg-gradient-to-b from-rose-950/70 via-[#4c0519] to-[#19030b] shadow-[0_0_25px_rgba(244,114,182,0.35)]',
      winValue: 'text-pink-200 drop-shadow-[0_0_12px_rgba(244,114,182,0.85)]',
      spinBtn: 'bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400 border-2 border-pink-200 text-white shadow-[0_0_30px_rgba(244,63,94,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #fb7185 0%, #ec4899 55%, #fbbf24 100%)',
      tabsWrap: 'border-rose-400/35 bg-[#4c0820]/90',
      tabsPanel: 'border-rose-400/50 bg-[#4c0820]/95',
      tabsNav: 'bg-[#2c0615] border-rose-400/30',
      tabsActive: 'bg-gradient-to-r from-rose-400 via-pink-500 to-amber-400 text-white',
      flags: ['#fb7185', '#f472b6', '#fde047', '#10b981', '#fda4af']
    }
  },
  sunsetOrange: {
    card: {
      shell: 'border-orange-400/85 bg-gradient-to-b from-[#7c2d12] via-[#541d09] to-[#2c0e04] hover:border-orange-300',
      bgCss: 'linear-gradient(180deg, #7c2d12 0%, #541d09 55%, #2c0e04 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(67,20,7,0.12) 0%, rgba(84,29,9,0.58) 45%, rgba(35,11,3,0.96) 86%)',
      borderHex: 'rgba(251, 146, 60, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(249,115,22,0.45)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(251,146,60,0.75)',
      btnBgCss: 'linear-gradient(90deg, #fb923c 0%, #f59e0b 50%, #eab308 100%)',
      accentTextHex: '#fed7aa',
      shimmer: 'via-orange-300/20',
      titleText: 'text-orange-200',
      infoBox: 'border-orange-300/30 bg-[#230b03]/70',
      playBtn: 'border-amber-200 text-slate-950',
      circleBg: 'from-[#9a3412] via-[#5a1e08] to-[#2a0c03]',
      circleGlow: 'from-orange-400/30',
      waveRing: 'border-orange-300/90 shadow-[0_0_20px_rgba(251,146,60,0.85)]',
      pillIdle: 'bg-orange-950/90 border-orange-400/60 text-orange-200',
      pillActive: 'bg-gradient-to-r from-orange-500 to-yellow-400 border-amber-100 text-slate-950'
    },
    inner: {
      pageBg: 'bg-[#2a1106]',
      pageBgCss: '#2a1106',
      topBar: 'border-orange-400/50 bg-[#5c200b]/95',
      backBtn: 'border-orange-400/50 bg-[#3a1406] text-orange-200 hover:bg-orange-950',
      titlePill: 'text-orange-200 border-orange-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#6c250d] via-[#451707] to-[#5d1f0a] border-orange-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(249,115,22,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #6c250d 0%, #451707 50%, #5d1f0a 100%)',
      cabinetInner: 'border-orange-400/70 bg-gradient-to-b from-[#331305] via-[#4a1c08] to-[#1f0a03] shadow-[0_0_50px_rgba(249,115,22,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #331305 0%, #4a1c08 55%, #1f0a03 100%)',
      cabinetBorderHex: 'rgba(251, 146, 60, 0.85)',
      headerPanel: 'from-orange-900/75 via-[#421707]/90 to-[#250c03] border-orange-400/35',
      headerTitle: 'text-orange-200',
      multBadge: 'border-orange-400/60 bg-orange-950/85 text-orange-200',
      reelFrame: 'border-orange-500/45 bg-[#190903]',
      winBox: 'border-orange-400/90 bg-gradient-to-b from-orange-950/70 via-[#5a1f09] to-[#190903] shadow-[0_0_25px_rgba(251,146,60,0.35)]',
      winValue: 'text-orange-200 drop-shadow-[0_0_12px_rgba(251,146,60,0.85)]',
      spinBtn: 'bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-400 border-2 border-orange-200 text-slate-950 shadow-[0_0_30px_rgba(249,115,22,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #fb923c 0%, #f59e0b 55%, #facc15 100%)',
      tabsWrap: 'border-orange-400/35 bg-[#4d1b09]/90',
      tabsPanel: 'border-orange-400/50 bg-[#4d1b09]/95',
      tabsNav: 'bg-[#2a1106] border-orange-400/30',
      tabsActive: 'bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-400 text-slate-950',
      flags: ['#fb923c', '#facc15', '#84cc16', '#f97316', '#fde047']
    }
  },
  sapphireCyan: {
    card: {
      shell: 'border-cyan-400/85 bg-gradient-to-b from-[#0e4a6d] via-[#0a3652] to-[#041d2e] hover:border-cyan-300',
      bgCss: 'linear-gradient(180deg, #0e4a6d 0%, #0a3652 55%, #041d2e 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(12,74,110,0.12) 0%, rgba(10,54,82,0.58) 45%, rgba(3,21,34,0.96) 86%)',
      borderHex: 'rgba(34, 211, 238, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(6,182,212,0.45)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(34,211,238,0.75)',
      btnBgCss: 'linear-gradient(90deg, #22d3ee 0%, #38bdf8 50%, #2dd4bf 100%)',
      accentTextHex: '#a5f3fc',
      shimmer: 'via-cyan-300/20',
      titleText: 'text-cyan-200',
      infoBox: 'border-cyan-300/30 bg-[#031522]/70',
      playBtn: 'border-cyan-200 text-slate-950',
      circleBg: 'from-[#0369a1] via-[#0c4a6e] to-[#042338]',
      circleGlow: 'from-cyan-400/30',
      waveRing: 'border-cyan-300/90 shadow-[0_0_20px_rgba(34,211,238,0.85)]',
      pillIdle: 'bg-cyan-950/90 border-cyan-400/60 text-cyan-200',
      pillActive: 'bg-gradient-to-r from-cyan-400 to-sky-500 border-cyan-100 text-slate-950'
    },
    inner: {
      pageBg: 'bg-[#062235]',
      pageBgCss: '#062235',
      topBar: 'border-cyan-400/50 bg-[#0b3b59]/95',
      backBtn: 'border-cyan-400/50 bg-[#07263b] text-cyan-200 hover:bg-cyan-950',
      titlePill: 'text-cyan-200 border-cyan-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#0e4a6d] via-[#083047] to-[#0a3c59] border-cyan-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(34,211,238,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #0e4a6d 0%, #083047 50%, #0a3c59 100%)',
      cabinetInner: 'border-cyan-400/70 bg-gradient-to-b from-[#062438] via-[#09324d] to-[#041724] shadow-[0_0_50px_rgba(6,182,212,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #062438 0%, #09324d 55%, #041724 100%)',
      cabinetBorderHex: 'rgba(34, 211, 238, 0.85)',
      headerPanel: 'from-sky-900/75 via-[#09304a]/90 to-[#041a29] border-cyan-400/35',
      headerTitle: 'text-cyan-200',
      multBadge: 'border-cyan-400/60 bg-cyan-950/85 text-cyan-200',
      reelFrame: 'border-cyan-400/45 bg-[#03131f]',
      winBox: 'border-cyan-400/90 bg-gradient-to-b from-cyan-950/70 via-[#083a54] to-[#03131f] shadow-[0_0_25px_rgba(34,211,238,0.35)]',
      winValue: 'text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.85)]',
      spinBtn: 'bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 border-2 border-cyan-100 text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #22d3ee 0%, #38bdf8 55%, #2dd4bf 100%)',
      tabsWrap: 'border-cyan-400/35 bg-[#093652]/90',
      tabsPanel: 'border-cyan-400/50 bg-[#093652]/95',
      tabsNav: 'bg-[#062235] border-cyan-400/30',
      tabsActive: 'bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 text-slate-950',
      flags: ['#38bdf8', '#22d3ee', '#facc15', '#10b981', '#7dd3fc']
    }
  },
  violetNeon: {
    card: {
      shell: 'border-violet-400/85 bg-gradient-to-b from-[#2e1065] via-[#1e1b4b] to-[#0f0a29] hover:border-violet-300',
      bgCss: 'linear-gradient(180deg, #2e1065 0%, #1e1b4b 55%, #0f0a29 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(46,16,101,0.12) 0%, rgba(30,27,75,0.58) 45%, rgba(12,8,36,0.96) 86%)',
      borderHex: 'rgba(167, 139, 250, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(139,92,246,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(167,139,250,0.78)',
      btnBgCss: 'linear-gradient(90deg, #a78bfa 0%, #818cf8 50%, #38bdf8 100%)',
      accentTextHex: '#ddd6fe',
      shimmer: 'via-violet-300/20',
      titleText: 'text-violet-200',
      infoBox: 'border-violet-300/30 bg-[#0c0824]/70',
      playBtn: 'border-violet-200 text-slate-950',
      circleBg: 'from-[#3730a3] via-[#1e1b4b] to-[#09071a]',
      circleGlow: 'from-violet-400/30',
      waveRing: 'border-violet-300/90 shadow-[0_0_20px_rgba(167,139,250,0.85)]',
      pillIdle: 'bg-indigo-950/90 border-violet-400/60 text-violet-200',
      pillActive: 'bg-gradient-to-r from-violet-500 to-sky-400 border-violet-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#120e2e]',
      pageBgCss: '#120e2e',
      topBar: 'border-violet-400/50 bg-[#231957]/95',
      backBtn: 'border-violet-400/50 bg-[#18123d] text-violet-200 hover:bg-indigo-950',
      titlePill: 'text-violet-200 border-violet-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#2e1065] via-[#1e1b4b] to-[#271759] border-violet-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(139,92,246,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #2e1065 0%, #1e1b4b 50%, #271759 100%)',
      cabinetInner: 'border-violet-400/70 bg-gradient-to-b from-[#17113b] via-[#211952] to-[#0b0821] shadow-[0_0_50px_rgba(139,92,246,0.38)]',
      cabinetInnerCss: 'linear-gradient(180deg, #17113b 0%, #211952 55%, #0b0821 100%)',
      cabinetBorderHex: 'rgba(167, 139, 250, 0.85)',
      headerPanel: 'from-indigo-900/75 via-[#1c1545]/90 to-[#0e0a26] border-violet-400/35',
      headerTitle: 'text-violet-200',
      multBadge: 'border-violet-400/60 bg-indigo-950/85 text-violet-200',
      reelFrame: 'border-violet-400/45 bg-[#09061a]',
      winBox: 'border-violet-400/90 bg-gradient-to-b from-indigo-950/70 via-[#2a1f63] to-[#09061a] shadow-[0_0_25px_rgba(167,139,250,0.35)]',
      winValue: 'text-violet-200 drop-shadow-[0_0_12px_rgba(167,139,250,0.85)]',
      spinBtn: 'bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 border-2 border-violet-100 text-slate-950 shadow-[0_0_30px_rgba(139,92,246,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #a78bfa 0%, #818cf8 55%, #38bdf8 100%)',
      tabsWrap: 'border-violet-400/35 bg-[#201652]/90',
      tabsPanel: 'border-violet-400/50 bg-[#201652]/95',
      tabsNav: 'bg-[#120e2e] border-violet-400/30',
      tabsActive: 'bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 text-slate-950',
      flags: ['#a78bfa', '#38bdf8', '#c084fc', '#60a5fa', '#e879f9']
    }
  }
};

function makeGame({
  id,
  tableCode,
  displayName,
  animal,
  animalName,
  category,
  gameType = 'Spin-Based',
  soundLabel,
  icon,
  badge,
  description,
  particles,
  paletteKey = 'emeraldGold',
  bgImage = null,
  symbols,
  payouts = [18, 12, 8, 6, 4]
}) {
  const palette = THEME_PALETTES[paletteKey] || THEME_PALETTES.emeraldGold;
  const [s1, s2, s3, s4, s5] = symbols;
  return {
    id,
    tableCode,
    title: displayName,
    displayName,
    animal,
    animalName,
    category,
    gameType,
    soundLabel,
    tagline: `3×3 Reels · ${animalName} · ${gameType}`,
    genre: `${category} Arcade`,
    status: 'live',
    badge,
    icon,
    bgImage,
    particles,
    accentBorder: 'border-amber-400/80',
    description,
    minBet: 10,
    maxBet: 5000,
    maxMultiplier: '100×',
    theme: palette,
    payTable: {
      [s1]: payouts[0],
      [s2]: payouts[1],
      [s3]: payouts[2],
      [s4]: payouts[3],
      [s5]: payouts[4],
      A: 3,
      K: 2,
      Q: 2
    },
    symbolLabels: [
      { id: s1, label: s1.replace('_', ' '), payout: `${payouts[0]}×` },
      { id: s2, label: s2.replace('_', ' '), payout: `${payouts[1]}×` },
      { id: s3, label: s3.replace('_', ' '), payout: `${payouts[2]}×` },
      { id: s4, label: s4.replace('_', ' '), payout: `${payouts[3]}×` },
      { id: s5, label: s5.replace('_', ' '), payout: `${payouts[4]}×` },
      { id: 'A', label: 'Ace (A)', payout: '3×' },
      { id: 'K', label: 'King (K)', payout: '2×' },
      { id: 'Q', label: 'Queen (Q)', payout: '2×' }
    ],
    reelStrips: buildReelStrips([s1, s2, s3, s4, s5])
  };
}

export const GAMES_CATALOG = [
  // --- 5 ANIMAL GAMES ---
  makeGame({
    id: 'pinata-wins', tableCode: 'TBL-01', displayName: '365 SLOTS Royale',
    animal: 'lion', animalName: 'Royal Lion', category: 'Animals',
    soundLabel: 'ROAR!', icon: '🦁', badge: 'LION EDITION', bgImage: '/animals/lion-card.jpg',
    particles: ['✨', '👑', '🪙'], paletteKey: 'emeraldGold',
    description: 'Spin with the Royal Lion across 3×3 reels, 5 paylines, and golden multipliers.',
    symbols: ['SKULL', 'SOMBRERO', 'MARACAS', 'TACO', 'CHILI'], payouts: [15, 10, 8, 5, 4]
  }),
  makeGame({
    id: 'lucky-cat', tableCode: 'TBL-02', displayName: 'Lucky Cat Fortune',
    animal: 'cat', animalName: 'Lucky Cat', category: 'Animals',
    soundLabel: 'MEOW!', icon: '🐱', badge: 'CAT EDITION', bgImage: '/animals/cat-card.jpg',
    particles: ['🌸', '🐟', '🔔'], paletteKey: 'crimsonPink',
    description: 'Play with the Lucky Cat to match golden koi fish, bells, and crowns on 5 paylines.',
    symbols: ['CROWN', 'FISH', 'BELL', 'YARN', 'MILK'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'golden-dog', tableCode: 'TBL-03', displayName: 'Golden Dog Dash',
    animal: 'dog', animalName: 'Golden Pup', category: 'Animals',
    soundLabel: 'WOOF!', icon: '🐶', badge: 'DOG EDITION', bgImage: '/animals/dog-card.jpg',
    particles: ['🦴', '🏆', '🐾'], paletteKey: 'sunsetOrange',
    description: 'Chase golden trophies, bones, and paw charms with the energetic Golden Pup.',
    symbols: ['TROPHY', 'BONE', 'PAW', 'COLLAR', 'BALL'], payouts: [16, 11, 8, 5, 4]
  }),
  makeGame({
    id: 'royal-elephant', tableCode: 'TBL-04', displayName: 'Royal Elephant Crown',
    animal: 'elephant', animalName: 'Royal Elephant', category: 'Animals',
    soundLabel: 'PAWOO!', icon: '🐘', badge: 'ELEPHANT EDITION', bgImage: '/animals/elephant-card.jpg',
    particles: ['💧', '🪷', '💎'], paletteKey: 'sapphireCyan',
    description: 'March with the Royal Elephant for emerald jewels, lotus blooms, and water splashes.',
    symbols: ['JEWEL', 'LOTUS', 'TUSK', 'DRUM', 'CROWN'], payouts: [20, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'cyber-wolf', tableCode: 'TBL-05', displayName: 'Cyber Wolf Nights',
    animal: 'wolf', animalName: 'Cyber Wolf', category: 'Animals',
    soundLabel: 'AWOO!', icon: '🐺', badge: 'WOLF EDITION', bgImage: '/animals/wolf-card.jpg',
    particles: ['🌙', '❄️', '💎'], paletteKey: 'violetNeon',
    description: 'Howl at the full moon with the Silver Wolf to unlock crystal and star rewards.',
    symbols: ['MOON', 'CRYSTAL', 'FANG', 'COMPASS', 'STAR'], payouts: [18, 12, 8, 6, 4]
  }),

  // --- 6 BIRD GAMES ---
  makeGame({
    id: 'sky-eagle', tableCode: 'TBL-06', displayName: 'Golden Eagle Soar',
    animal: 'bird-eagle', animalName: 'Golden Eagle', category: 'Birds',
    soundLabel: 'SCREECH!', icon: '🦅', badge: 'EAGLE EDITION',
    particles: ['🪶', '💨', '👑'], paletteKey: 'sunsetOrange',
    description: 'Soar high with the Golden Eagle to capture wind wings, crowns, and sky prizes.',
    symbols: ['WING', 'CROWN', 'FEATHER', 'COMPASS', 'NEST'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'crimson-phoenix', tableCode: 'TBL-07', displayName: 'Crimson Phoenix Rise',
    animal: 'bird-phoenix', animalName: 'Crimson Phoenix', category: 'Birds',
    soundLabel: 'FLARE!', icon: '🔥', badge: 'PHOENIX EDITION',
    particles: ['🔥', '🪶', '✨'], paletteKey: 'crimsonPink',
    description: 'Ignite the 3×3 reels with flaming feathers, sun orbs, and rebirth multipliers.',
    symbols: ['FLAME', 'WING', 'FEATHER', 'SUN', 'JEWEL'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'emerald-parrot', tableCode: 'TBL-08', displayName: 'Emerald Parrot Party',
    animal: 'bird-parrot', animalName: 'Emerald Parrot', category: 'Birds',
    soundLabel: 'SQUAWK!', icon: '🦜', badge: 'PARROT EDITION',
    particles: ['🦜', '🪶', '🪙'], paletteKey: 'emeraldGold',
    description: 'Tropical jungle spins with the Emerald Parrot, bright plumes, and treasure chests.',
    symbols: ['PLUME', 'FEATHER', 'BELL', 'WING', 'NEST'], payouts: [16, 11, 8, 5, 4]
  }),
  makeGame({
    id: 'midnight-owl', tableCode: 'TBL-09', displayName: 'Midnight Owl Wisdom',
    animal: 'bird-owl', animalName: 'Midnight Owl', category: 'Birds',
    soundLabel: 'HOOT!', icon: '🦉', badge: 'OWL EDITION',
    particles: ['🦉', '🌙', '⭐'], paletteKey: 'violetNeon',
    description: 'Spin under starlight with the Midnight Owl for moon crystals and ancient wings.',
    symbols: ['MOON', 'WING', 'CRYSTAL', 'FEATHER', 'STAR'], payouts: [18, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'sapphire-peacock', tableCode: 'TBL-10', displayName: 'Royal Peacock Plume',
    animal: 'bird-peacock', animalName: 'Royal Peacock', category: 'Birds',
    soundLabel: 'CHIRP!', icon: '🦚', badge: 'PEACOCK EDITION',
    particles: ['🦚', '💎', '🪷'], paletteKey: 'sapphireCyan',
    description: 'Fan the royal sapphire feathers with radiant lotuses, jewels, and crowns.',
    symbols: ['PLUME', 'JEWEL', 'LOTUS', 'FEATHER', 'CROWN'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'frost-falcon', tableCode: 'TBL-11', displayName: 'Frost Falcon Strike',
    animal: 'bird-falcon', animalName: 'Frost Falcon', category: 'Birds',
    soundLabel: 'KREE!', icon: '🪽', badge: 'FALCON EDITION',
    particles: ['❄️', '🪽', '💎'], paletteKey: 'sapphireCyan',
    description: 'Diving arctic strikes across frost crystals, wings, and frozen star compasses.',
    symbols: ['WING', 'CRYSTAL', 'STAR', 'FEATHER', 'COMPASS'], payouts: [18, 12, 8, 5, 4]
  }),

  // --- 8 MYTHIC GOD GAMES ---
  makeGame({
    id: 'thunder-zeus', tableCode: 'TBL-12', displayName: 'Olympus Thunder King',
    animal: 'god-zeus', animalName: 'Thunder King', category: 'Mythic Gods',
    soundLabel: 'BOOM!', icon: '⚡', badge: 'ZEUS EDITION',
    particles: ['⚡', '👑', '🌩️'], paletteKey: 'violetNeon',
    description: 'Command sky bolts and golden crowns from Mount Olympus across 5 active paylines.',
    symbols: ['BOLT', 'CROWN', 'HALO', 'WING', 'STAR'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'sun-ra', tableCode: 'TBL-13', displayName: 'Solar Ra Dynasty',
    animal: 'god-ra', animalName: 'Solar Ra', category: 'Mythic Gods',
    soundLabel: 'RADIANCE!', icon: '☀️', badge: 'SOLAR EDITION',
    particles: ['☀️', '👑', '✨'], paletteKey: 'sunsetOrange',
    description: 'Ancient golden sun dynasty packed with solar discs, jewels, and desert crowns.',
    symbols: ['SUN', 'CROWN', 'JEWEL', 'CHAKRA', 'FLAME'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'trident-poseidon', tableCode: 'TBL-14', displayName: 'Ocean Trident Lord',
    animal: 'god-poseidon', animalName: 'Ocean Lord', category: 'Mythic Gods',
    soundLabel: 'SPLASH!', icon: '🔱', badge: 'OCEAN EDITION',
    particles: ['🔱', '🌊', '💎'], paletteKey: 'sapphireCyan',
    description: 'Dive for Atlantis riches with glowing tridents, ocean pearls, and emerald gems.',
    symbols: ['TRIDENT', 'JEWEL', 'CRYSTAL', 'CROWN', 'COMPASS'], payouts: [20, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'chakra-hanuman', tableCode: 'TBL-15', displayName: 'Mighty Bajrang Power',
    animal: 'god-bajrang', animalName: 'Mighty Bajrang', category: 'Mythic Gods',
    soundLabel: 'JAI HO!', icon: '☸️', badge: 'BAJRANG EDITION',
    particles: ['☸️', '🔥', '👑'], paletteKey: 'sunsetOrange',
    description: 'Unleash golden devotion with sacred chakras, sun rays, and divine crowns.',
    symbols: ['CHAKRA', 'SUN', 'FLAME', 'DRUM', 'CROWN'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'flute-krishna', tableCode: 'TBL-16', displayName: 'Divine Lotus Realm',
    animal: 'god-lotus', animalName: 'Lotus Deity', category: 'Mythic Gods',
    soundLabel: 'CHIME!', icon: '🪷', badge: 'LOTUS EDITION',
    particles: ['🪷', '🦚', '✨'], paletteKey: 'emeraldGold',
    description: 'Peaceful fortune spins adorned with peacock plumes, sacred lotuses, and crowns.',
    symbols: ['LOTUS', 'PLUME', 'HALO', 'CHAKRA', 'BELL'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'asgard-thor', tableCode: 'TBL-17', displayName: 'Valhalla Hammer Clash',
    animal: 'god-thor', animalName: 'Valhalla Thor', category: 'Mythic Gods',
    soundLabel: 'THUNDER!', icon: '🔨', badge: 'THOR EDITION',
    particles: ['🔨', '⚡', '🛡️'], paletteKey: 'sapphireCyan',
    description: 'Strike the Viking anvil with mighty hammers, storm bolts, and shields.',
    symbols: ['HAMMER', 'BOLT', 'SHIELD', 'CROWN', 'STAR'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'anubis-vault', tableCode: 'TBL-18', displayName: 'Golden Anubis Tomb',
    animal: 'god-anubis', animalName: 'Golden Anubis', category: 'Mythic Gods', gameType: 'Card-Based',
    soundLabel: 'HOWL!', icon: '🐺', badge: 'CARD & SPIN',
    particles: ['♠️', '👑', '✨'], paletteKey: 'emeraldGold',
    description: 'Unlock Pharaoh card-spin vaults combining royal spades, hearts, and gold crowns.',
    symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'fire-agni', tableCode: 'TBL-19', displayName: 'Blazing Agni Flame',
    animal: 'god-agni', animalName: 'Blazing Agni', category: 'Mythic Gods',
    soundLabel: 'BLAZE!', icon: '🔥', badge: 'AGNI EDITION',
    particles: ['🔥', '☀️', '🪙'], paletteKey: 'crimsonPink',
    description: 'Sacred wildfire multipliers blazed with sun halos, flames, and golden chalices.',
    symbols: ['FLAME', 'SUN', 'HALO', 'TROPHY', 'CHILI'], payouts: [19, 13, 9, 6, 4]
  }),

  // --- 8 HERO LEGENDS (Marvel-Inspired Cosmic/Armored Heroes) ---
  makeGame({
    id: 'iron-titan', tableCode: 'TBL-20', displayName: 'Iron Reactor MK-7',
    animal: 'hero-iron', animalName: 'Iron Reactor', category: 'Hero Legends',
    soundLabel: 'BLAST!', icon: '🛡️', badge: 'HERO TECH',
    particles: ['💠', '🚀', '⚡'], paletteKey: 'crimsonPink',
    description: 'Power up the Mark-7 arc reactor across plasma lasers and titanium multipliers.',
    symbols: ['REACTOR', 'BLASTER', 'SHIELD', 'CYBER', 'JET'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'spider-striker', tableCode: 'TBL-21', displayName: 'Web Striker Nights',
    animal: 'hero-spider', animalName: 'Web Striker', category: 'Hero Legends', gameType: 'Card-Based',
    soundLabel: 'THWIP!', icon: '🕸️', badge: 'CARD HERO',
    particles: ['🕸️', '♥️', '♠️'], paletteKey: 'crimsonPink',
    description: 'Swing across skyline rooftops collecting wild jokers, web suits, and bonus spins.',
    symbols: ['WEB', 'JOKER', 'SPADE', 'HEART', 'STAR'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'panther-king', tableCode: 'TBL-22', displayName: 'Vibranium Shadow King',
    animal: 'hero-panther', animalName: 'Shadow Panther', category: 'Hero Legends',
    soundLabel: 'CLAW!', icon: '🐾', badge: 'WAKANDA ROYALE',
    particles: ['🐾', '💎', '👑'], paletteKey: 'violetNeon',
    description: 'Hidden kingdom riches glowing with vibranium claws, jewels, and purple energy.',
    symbols: ['CLAW', 'JEWEL', 'CRYSTAL', 'CROWN', 'PAW'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'emerald-smash', tableCode: 'TBL-23', displayName: 'Gamma Titan Smash',
    animal: 'hero-gamma', animalName: 'Gamma Titan', category: 'Hero Legends',
    soundLabel: 'SMASH!', icon: '💚', badge: 'GAMMA EDITION',
    particles: ['💚', '⚡', '✊'], paletteKey: 'emeraldGold',
    description: 'Smash through reels with gamma gauntlets, atomic cores, and mega trophies.',
    symbols: ['GAUNTLET', 'CYBER', 'TROPHY', 'BOLT', 'JEWEL'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'star-shield', tableCode: 'TBL-24', displayName: 'Shield Sentinel Valor',
    animal: 'hero-shield', animalName: 'Shield Valor', category: 'Hero Legends', gameType: 'Card-Based',
    soundLabel: 'CLANG!', icon: '⭐', badge: 'CARD SENTINEL',
    particles: ['🛡️', '♦️', '⭐'], paletteKey: 'sapphireCyan',
    description: 'Defend the star vault matching hero shields, royal diamonds, and joker wilds.',
    symbols: ['SHIELD', 'STAR', 'CARD_DIAMOND', 'CLUB', 'JOKER'], payouts: [18, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'mystic-sorcerer', tableCode: 'TBL-25', displayName: 'Mystic Portal Sorcerer',
    animal: 'hero-mystic', animalName: 'Portal Mystic', category: 'Hero Legends',
    soundLabel: 'WARP!', icon: '🌀', badge: 'MYSTIC EDITION',
    particles: ['🌀', '✨', '🔮'], paletteKey: 'violetNeon',
    description: 'Bend time portals across spinning 3×3 sanctum symbols and arcane moons.',
    symbols: ['PORTAL', 'HEX', 'MOON', 'CRYSTAL', 'COMPASS'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'scarlet-witchcraft', tableCode: 'TBL-26', displayName: 'Scarlet Chaos Nova',
    animal: 'hero-chaos', animalName: 'Scarlet Nova', category: 'Hero Legends',
    soundLabel: 'HEX!', icon: '🔮', badge: 'CHAOS EDITION',
    particles: ['🔮', '♥️', '✨'], paletteKey: 'crimsonPink',
    description: 'Cast crimson chaos orbs over enchanted crowns, hearts, and hex crystals.',
    symbols: ['HEX', 'PORTAL', 'FLAME', 'HEART', 'CROWN'], payouts: [19, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'cosmic-blaze', tableCode: 'TBL-27', displayName: 'Cosmic Photon Captain',
    animal: 'hero-cosmic', animalName: 'Cosmic Captain', category: 'Hero Legends',
    soundLabel: 'NOVA!', icon: '🌟', badge: 'COSMIC EDITION',
    particles: ['🌟', '⚡', '✨'], paletteKey: 'sunsetOrange',
    description: 'Hyperlight galaxy jackpots powered by supernova stars, wings, and plasma bolts.',
    symbols: ['SUN', 'STAR', 'BOLT', 'WING', 'REACTOR'], payouts: [20, 13, 9, 6, 4]
  }),

  // --- 8 MECHA TRANSFORMERS ---
  makeGame({
    id: 'prime-bot', tableCode: 'TBL-28', displayName: 'Optimus Cyber Prime',
    animal: 'mecha-prime', animalName: 'Cyber Prime', category: 'Mecha Bots',
    soundLabel: 'ROLL OUT!', icon: '🤖', badge: 'PRIME MECHA',
    particles: ['🤖', '⚙️', '💠'], paletteKey: 'sapphireCyan',
    description: 'Transform the 3×3 matrix core with Cyber Prime, blasters, and energon gears.',
    symbols: ['MATRIX', 'REACTOR', 'CYBER', 'SHIELD', 'GEAR'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'bee-striker', tableCode: 'TBL-29', displayName: 'Volt Bee Racer',
    animal: 'mecha-bee', animalName: 'Volt Racer', category: 'Mecha Bots',
    soundLabel: 'BZZT!', icon: '🐝', badge: 'TURBO BOT',
    particles: ['⚡', '⚙️', '🏎️'], paletteKey: 'sunsetOrange',
    description: 'High-speed yellow scout spins fueled by lightning gears and nitro cells.',
    symbols: ['BOLT', 'GEAR', 'CYBER', 'STAR', 'TROPHY'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'mega-tron', tableCode: 'TBL-30', displayName: 'Chrome Decepti Core',
    animal: 'mecha-mega', animalName: 'Chrome Core', category: 'Mecha Bots', gameType: 'Card-Based',
    soundLabel: 'CRUSH!', icon: '⚙️', badge: 'CARD MECHA',
    particles: ['⚙️', '♠️', '⚡'], paletteKey: 'violetNeon',
    description: 'Dark energon card-spin battles featuring cyber blasters, spades, and fusions.',
    symbols: ['BLASTER', 'MATRIX', 'SPADE', 'CRYSTAL', 'GEAR'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'dino-mecha', tableCode: 'TBL-31', displayName: 'Rex Mecha Grimlock',
    animal: 'mecha-dino', animalName: 'Rex Mecha', category: 'Mecha Bots',
    soundLabel: 'STOMP!', icon: '🦖', badge: 'DINO BOT',
    particles: ['🦖', '🔥', '⚙️'], paletteKey: 'sunsetOrange',
    description: 'Prehistoric steel jaws chomp fiery multipliers, fangs, and gold trophies.',
    symbols: ['FLAME', 'FANG', 'GEAR', 'TROPHY', 'MATRIX'], payouts: [19, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'jet-seeker', tableCode: 'TBL-32', displayName: 'Star Jet Seeker',
    animal: 'mecha-jet', animalName: 'Star Seeker', category: 'Mecha Bots',
    soundLabel: 'SONIC!', icon: '✈️', badge: 'JET BOT',
    particles: ['✈️', '💨', '⭐'], paletteKey: 'sapphireCyan',
    description: 'Mach-5 aerial dogfight spinning supersonic wings, compasses, and plasma jets.',
    symbols: ['JET', 'WING', 'CYBER', 'COMPASS', 'STAR'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'sound-wave', tableCode: 'TBL-33', displayName: 'Cyber Wave Beat',
    animal: 'mecha-wave', animalName: 'Sonic Wave', category: 'Mecha Bots',
    soundLabel: 'PULSE!', icon: '🔊', badge: 'SONIC BOT',
    particles: ['🔊', '💠', '⚡'], paletteKey: 'violetNeon',
    description: 'Booming cyber soundwaves synchronize energon batteries, portals, and lasers.',
    symbols: ['CYBER', 'REACTOR', 'BLASTER', 'HEX', 'GEAR'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'shadow-racer', tableCode: 'TBL-34', displayName: 'Drift Shadow Mecha',
    animal: 'mecha-drift', animalName: 'Shadow Drift', category: 'Mecha Bots', gameType: 'Card-Based',
    soundLabel: 'SLASH!', icon: '⚔️', badge: 'CARD NINJA BOT',
    particles: ['⚔️', '♣️', '💎'], paletteKey: 'emeraldGold',
    description: 'Emerald cyber samurai combines lucky club cards, blades, and jade crystals.',
    symbols: ['CLUB', 'JEWEL', 'MATRIX', 'CARD_DIAMOND', 'GEAR'], payouts: [19, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'titan-core', tableCode: 'TBL-35', displayName: 'Omega Matrix Core',
    animal: 'mecha-omega', animalName: 'Omega Core', category: 'Mecha Bots',
    soundLabel: 'CHARGE!', icon: '🔋', badge: 'OMEGA EDITION',
    particles: ['🔋', '👑', '⚡'], paletteKey: 'emeraldGold',
    description: 'Supreme golden transformer finale delivering 100× matrix bursts across 5 paylines.',
    symbols: ['MATRIX', 'CROWN', 'CYBER', 'SUN', 'BOLT'], payouts: [20, 14, 10, 6, 4]
  })
];

export const GAME_CATEGORIES = ['All', 'Animals', 'Birds', 'Mythic Gods', 'Hero Legends', 'Mecha Bots', 'Card-Based'];

export function getGameById(id) {
  return GAMES_CATALOG.find((g) => g.id === id) || GAMES_CATALOG[0];
}
