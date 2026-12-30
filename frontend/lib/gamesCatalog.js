/**
 * Games Catalog Registry for 365 Slots / PAWGAME Arcade
 * 35 Themed 3x3 Slot & Card-Spin Games across 5 Universes:
 * - Animals (5) · Birds (6) · Mythic Gods (8) · Hero Legends (8) · Mecha Bots (8)
 * Shares unified 2-3s spin physics, daily winning feasibility, 30%/70% revenue split, and free spins rules.
 */

export const GRID_5X5_IDS = new Set([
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

export function buildReelStrips([s1, s2, s3, s4, s5], cols = 3) {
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
  },
  jadeEmerald: {
    card: {
      shell: 'border-lime-400/85 bg-gradient-to-b from-[#064e3b] via-[#043629] to-[#021c15] hover:border-lime-300',
      bgCss: 'linear-gradient(180deg, #064e3b 0%, #043629 55%, #021c15 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(6,78,59,0.12) 0%, rgba(4,54,41,0.58) 45%, rgba(2,28,21,0.96) 86%)',
      borderHex: 'rgba(163, 230, 53, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(132,204,22,0.45)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(163,230,53,0.75)',
      btnBgCss: 'linear-gradient(90deg, #a3e635 0%, #22c55e 50%, #10b981 100%)',
      accentTextHex: '#d9f99d',
      shimmer: 'via-lime-300/20',
      titleText: 'text-lime-200',
      infoBox: 'border-lime-300/30 bg-[#021a13]/75',
      playBtn: 'border-lime-200 text-slate-950',
      circleBg: 'from-[#14532d] via-[#052e16] to-[#02180b]',
      circleGlow: 'from-lime-400/30',
      waveRing: 'border-lime-300/90 shadow-[0_0_20px_rgba(163,230,53,0.85)]',
      pillIdle: 'bg-emerald-950/90 border-lime-400/60 text-lime-200',
      pillActive: 'bg-gradient-to-r from-lime-400 to-emerald-500 border-lime-100 text-slate-950'
    },
    inner: {
      pageBg: 'bg-[#03241b]',
      pageBgCss: '#03241b',
      topBar: 'border-lime-400/50 bg-[#064e3b]/95',
      backBtn: 'border-lime-400/50 bg-[#043629] text-lime-200 hover:bg-emerald-950',
      titlePill: 'text-lime-200 border-lime-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#064e3b] via-[#032e23] to-[#054030] border-lime-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(132,204,22,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #064e3b 0%, #032e23 50%, #054030 100%)',
      cabinetInner: 'border-lime-400/70 bg-gradient-to-b from-[#03241b] via-[#05382a] to-[#01140e] shadow-[0_0_50px_rgba(132,204,22,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #03241b 0%, #05382a 55%, #01140e 100%)',
      cabinetBorderHex: 'rgba(163, 230, 53, 0.85)',
      headerPanel: 'from-emerald-900/75 via-[#053326]/90 to-[#021c15] border-lime-400/35',
      headerTitle: 'text-lime-200',
      multBadge: 'border-lime-400/60 bg-emerald-950/85 text-lime-200',
      reelFrame: 'border-lime-400/45 bg-[#01140e]',
      winBox: 'border-lime-400/90 bg-gradient-to-b from-emerald-950/70 via-[#063d2d] to-[#01140e] shadow-[0_0_25px_rgba(163,230,53,0.35)]',
      winValue: 'text-lime-200 drop-shadow-[0_0_12px_rgba(163,230,53,0.85)]',
      spinBtn: 'bg-gradient-to-r from-lime-400 via-green-400 to-emerald-400 border-2 border-lime-100 text-slate-950 shadow-[0_0_30px_rgba(132,204,22,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #a3e635 0%, #22c55e 55%, #10b981 100%)',
      tabsWrap: 'border-lime-400/35 bg-[#053b2c]/90',
      tabsPanel: 'border-lime-400/50 bg-[#053b2c]/95',
      tabsNav: 'bg-[#03241b] border-lime-400/30',
      tabsActive: 'bg-gradient-to-r from-lime-400 via-green-400 to-emerald-400 text-slate-950',
      flags: ['#a3e635', '#22c55e', '#facc15', '#34d399', '#bef264']
    }
  },
  rubyGold: {
    card: {
      shell: 'border-amber-300/85 bg-gradient-to-b from-[#7f1d1d] via-[#450a0a] to-[#1c0404] hover:border-amber-200',
      bgCss: 'linear-gradient(180deg, #7f1d1d 0%, #450a0a 55%, #1c0404 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(127,29,29,0.12) 0%, rgba(69,10,10,0.58) 45%, rgba(24,4,4,0.96) 86%)',
      borderHex: 'rgba(252, 211, 77, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(239,68,68,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(252,211,77,0.78)',
      btnBgCss: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 50%, #eab308 100%)',
      accentTextHex: '#fde68a',
      shimmer: 'via-amber-200/20',
      titleText: 'text-amber-200',
      infoBox: 'border-amber-300/30 bg-[#180404]/75',
      playBtn: 'border-amber-200 text-slate-950',
      circleBg: 'from-[#991b1b] via-[#450a0a] to-[#1a0303]',
      circleGlow: 'from-amber-400/30',
      waveRing: 'border-amber-300/90 shadow-[0_0_20px_rgba(245,158,11,0.85)]',
      pillIdle: 'bg-red-950/90 border-amber-400/60 text-amber-200',
      pillActive: 'bg-gradient-to-r from-amber-500 to-red-500 border-amber-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#210606]',
      pageBgCss: '#210606',
      topBar: 'border-amber-400/50 bg-[#5c1111]/95',
      backBtn: 'border-amber-400/50 bg-[#3b0a0a] text-amber-200 hover:bg-red-950',
      titlePill: 'text-amber-200 border-amber-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#7f1d1d] via-[#450a0a] to-[#631313] border-amber-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(239,68,68,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #7f1d1d 0%, #450a0a 50%, #631313 100%)',
      cabinetInner: 'border-amber-400/70 bg-gradient-to-b from-[#2e0707] via-[#4a0d0d] to-[#170303] shadow-[0_0_50px_rgba(245,158,11,0.38)]',
      cabinetInnerCss: 'linear-gradient(180deg, #2e0707 0%, #4a0d0d 55%, #170303 100%)',
      cabinetBorderHex: 'rgba(252, 211, 77, 0.85)',
      headerPanel: 'from-red-900/75 via-[#420c0c]/90 to-[#210505] border-amber-400/35',
      headerTitle: 'text-amber-200',
      multBadge: 'border-amber-400/60 bg-red-950/85 text-amber-200',
      reelFrame: 'border-amber-400/45 bg-[#140303]',
      winBox: 'border-amber-400/90 bg-gradient-to-b from-red-950/70 via-[#571010] to-[#140303] shadow-[0_0_25px_rgba(251,191,36,0.35)]',
      winValue: 'text-amber-200 drop-shadow-[0_0_12px_rgba(251,191,36,0.85)]',
      spinBtn: 'bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 border-2 border-amber-100 text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #fbbf24 0%, #ef4444 55%, #f59e0b 100%)',
      tabsWrap: 'border-amber-400/35 bg-[#450a0a]/90',
      tabsPanel: 'border-amber-400/50 bg-[#450a0a]/95',
      tabsNav: 'bg-[#210606] border-amber-400/30',
      tabsActive: 'bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 text-slate-950',
      flags: ['#f59e0b', '#ef4444', '#fde047', '#fb923c', '#fca5a5']
    }
  },
  cobaltElectric: {
    card: {
      shell: 'border-blue-400/85 bg-gradient-to-b from-[#1e3a8a] via-[#172554] to-[#090f29] hover:border-sky-300',
      bgCss: 'linear-gradient(180deg, #1e3a8a 0%, #172554 55%, #090f29 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(30,58,138,0.12) 0%, rgba(23,37,84,0.58) 45%, rgba(9,15,41,0.96) 86%)',
      borderHex: 'rgba(96, 165, 250, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(59,130,246,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(96,165,250,0.78)',
      btnBgCss: 'linear-gradient(90deg, #60a5fa 0%, #3b82f6 50%, #22d3ee 100%)',
      accentTextHex: '#bfdbfe',
      shimmer: 'via-sky-300/20',
      titleText: 'text-sky-200',
      infoBox: 'border-blue-300/30 bg-[#070d24]/75',
      playBtn: 'border-sky-200 text-slate-950',
      circleBg: 'from-[#1d4ed8] via-[#172554] to-[#090f29]',
      circleGlow: 'from-sky-400/30',
      waveRing: 'border-sky-300/90 shadow-[0_0_20px_rgba(96,165,250,0.85)]',
      pillIdle: 'bg-blue-950/90 border-sky-400/60 text-sky-200',
      pillActive: 'bg-gradient-to-r from-sky-400 to-blue-600 border-sky-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#0b1333]',
      pageBgCss: '#0b1333',
      topBar: 'border-blue-400/50 bg-[#172554]/95',
      backBtn: 'border-blue-400/50 bg-[#101c42] text-sky-200 hover:bg-blue-950',
      titlePill: 'text-sky-200 border-blue-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#1e3a8a] via-[#172554] to-[#172c69] border-blue-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(59,130,246,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #1e3a8a 0%, #172554 50%, #172c69 100%)',
      cabinetInner: 'border-blue-400/70 bg-gradient-to-b from-[#0e1a40] via-[#152459] to-[#060b1f] shadow-[0_0_50px_rgba(59,130,246,0.38)]',
      cabinetInnerCss: 'linear-gradient(180deg, #0e1a40 0%, #152459 55%, #060b1f 100%)',
      cabinetBorderHex: 'rgba(96, 165, 250, 0.85)',
      headerPanel: 'from-blue-900/75 via-[#14204d]/90 to-[#090f29] border-blue-400/35',
      headerTitle: 'text-sky-200',
      multBadge: 'border-blue-400/60 bg-blue-950/85 text-sky-200',
      reelFrame: 'border-blue-400/45 bg-[#060b1f]',
      winBox: 'border-blue-400/90 bg-gradient-to-b from-blue-950/70 via-[#1a2c6b] to-[#060b1f] shadow-[0_0_25px_rgba(96,165,250,0.35)]',
      winValue: 'text-sky-200 drop-shadow-[0_0_12px_rgba(96,165,250,0.85)]',
      spinBtn: 'bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400 border-2 border-sky-100 text-slate-950 shadow-[0_0_30px_rgba(59,130,246,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #60a5fa 0%, #3b82f6 55%, #22d3ee 100%)',
      tabsWrap: 'border-blue-400/35 bg-[#131f4a]/90',
      tabsPanel: 'border-blue-400/50 bg-[#131f4a]/95',
      tabsNav: 'bg-[#0b1333] border-blue-400/30',
      tabsActive: 'bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400 text-slate-950',
      flags: ['#60a5fa', '#22d3ee', '#fbbf24', '#818cf8', '#93c5fd']
    }
  },
  magentaCyber: {
    card: {
      shell: 'border-fuchsia-400/85 bg-gradient-to-b from-[#701a75] via-[#4a044e] to-[#1f0221] hover:border-fuchsia-300',
      bgCss: 'linear-gradient(180deg, #701a75 0%, #4a044e 55%, #1f0221 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(112,26,117,0.12) 0%, rgba(74,4,78,0.58) 45%, rgba(24,2,26,0.96) 86%)',
      borderHex: 'rgba(232, 121, 249, 0.9)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(217,70,239,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(232,121,249,0.78)',
      btnBgCss: 'linear-gradient(90deg, #e879f9 0%, #d946ef 50%, #38bdf8 100%)',
      accentTextHex: '#f5d0fe',
      shimmer: 'via-fuchsia-300/20',
      titleText: 'text-fuchsia-200',
      infoBox: 'border-fuchsia-300/30 bg-[#19021b]/75',
      playBtn: 'border-fuchsia-200 text-slate-950',
      circleBg: 'from-[#86198f] via-[#4a044e] to-[#1d021f]',
      circleGlow: 'from-fuchsia-400/30',
      waveRing: 'border-fuchsia-300/90 shadow-[0_0_20px_rgba(232,121,249,0.85)]',
      pillIdle: 'bg-fuchsia-950/90 border-fuchsia-400/60 text-fuchsia-200',
      pillActive: 'bg-gradient-to-r from-fuchsia-500 to-cyan-400 border-fuchsia-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#260329]',
      pageBgCss: '#260329',
      topBar: 'border-fuchsia-400/50 bg-[#520857]/95',
      backBtn: 'border-fuchsia-400/50 bg-[#38053b] text-fuchsia-200 hover:bg-fuchsia-950',
      titlePill: 'text-fuchsia-200 border-fuchsia-400/60 bg-black/50',
      cabinetOuter: 'bg-gradient-to-b from-[#701a75] via-[#4a044e] to-[#5e0f63] border-fuchsia-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(217,70,239,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #701a75 0%, #4a044e 50%, #5e0f63 100%)',
      cabinetInner: 'border-fuchsia-400/70 bg-gradient-to-b from-[#330436] via-[#4a064e] to-[#170118] shadow-[0_0_50px_rgba(217,70,239,0.38)]',
      cabinetInnerCss: 'linear-gradient(180deg, #330436 0%, #4a064e 55%, #170118 100%)',
      cabinetBorderHex: 'rgba(232, 121, 249, 0.85)',
      headerPanel: 'from-fuchsia-900/75 via-[#430547]/90 to-[#1f0221] border-fuchsia-400/35',
      headerTitle: 'text-fuchsia-200',
      multBadge: 'border-fuchsia-400/60 bg-fuchsia-950/85 text-fuchsia-200',
      reelFrame: 'border-fuchsia-400/45 bg-[#150117]',
      winBox: 'border-fuchsia-400/90 bg-gradient-to-b from-fuchsia-950/70 via-[#5a0761] to-[#150117] shadow-[0_0_25px_rgba(232,121,249,0.35)]',
      winValue: 'text-fuchsia-200 drop-shadow-[0_0_12px_rgba(232,121,249,0.85)]',
      spinBtn: 'bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 border-2 border-fuchsia-100 text-slate-950 shadow-[0_0_30px_rgba(217,70,239,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #e879f9 0%, #d946ef 55%, #38bdf8 100%)',
      tabsWrap: 'border-fuchsia-400/35 bg-[#46054a]/90',
      tabsPanel: 'border-fuchsia-400/50 bg-[#46054a]/95',
      tabsNav: 'bg-[#260329] border-fuchsia-400/30',
      tabsActive: 'bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 text-slate-950',
      flags: ['#e879f9', '#38bdf8', '#f472b6', '#c084fc', '#fde047']
    }
  },
  bumbleGold: {
    card: {
      shell: 'border-yellow-400/90 bg-gradient-to-b from-[#422006] via-[#1c1917] to-[#09090b] hover:border-yellow-300',
      bgCss: 'linear-gradient(180deg, #422006 0%, #1c1917 55%, #09090b 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(66,32,6,0.14) 0%, rgba(28,25,23,0.58) 45%, rgba(9,9,11,0.96) 86%)',
      borderHex: 'rgba(250, 204, 21, 0.92)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(250,204,21,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(250,204,21,0.8)',
      btnBgCss: 'linear-gradient(90deg, #facc15 0%, #eab308 55%, #f59e0b 100%)',
      accentTextHex: '#fef08a',
      shimmer: 'via-yellow-300/25',
      titleText: 'text-yellow-300',
      infoBox: 'border-yellow-400/30 bg-[#09090b]/80',
      playBtn: 'border-yellow-200 text-slate-950',
      circleBg: 'from-[#713f12] via-[#27272a] to-[#09090b]',
      circleGlow: 'from-yellow-400/30',
      waveRing: 'border-yellow-300/90 shadow-[0_0_20px_rgba(250,204,21,0.9)]',
      pillIdle: 'bg-zinc-900/95 border-yellow-400/65 text-yellow-300',
      pillActive: 'bg-gradient-to-r from-yellow-400 to-amber-500 border-yellow-100 text-slate-950'
    },
    inner: {
      pageBg: 'bg-[#12100b]',
      pageBgCss: '#12100b',
      topBar: 'border-yellow-400/55 bg-[#292524]/95',
      backBtn: 'border-yellow-400/50 bg-[#1c1917] text-yellow-300 hover:bg-zinc-900',
      titlePill: 'text-yellow-300 border-yellow-400/60 bg-black/60',
      cabinetOuter: 'bg-gradient-to-b from-[#422006] via-[#1c1917] to-[#292524] border-yellow-400/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_45px_rgba(250,204,21,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #422006 0%, #1c1917 50%, #292524 100%)',
      cabinetInner: 'border-yellow-400/75 bg-gradient-to-b from-[#1c1917] via-[#27272a] to-[#09090b] shadow-[0_0_50px_rgba(250,204,21,0.35)]',
      cabinetInnerCss: 'linear-gradient(180deg, #1c1917 0%, #27272a 55%, #09090b 100%)',
      cabinetBorderHex: 'rgba(250, 204, 21, 0.9)',
      headerPanel: 'from-yellow-900/65 via-[#1c1917]/95 to-[#09090b] border-yellow-400/35',
      headerTitle: 'text-yellow-300',
      multBadge: 'border-yellow-400/60 bg-zinc-900/90 text-yellow-300',
      reelFrame: 'border-yellow-400/50 bg-[#09090b]',
      winBox: 'border-yellow-400/90 bg-gradient-to-b from-yellow-950/65 via-[#27272a] to-[#09090b] shadow-[0_0_25px_rgba(250,204,21,0.38)]',
      winValue: 'text-yellow-300 drop-shadow-[0_0_12px_rgba(250,204,21,0.85)]',
      spinBtn: 'bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 border-2 border-yellow-100 text-slate-950 shadow-[0_0_30px_rgba(250,204,21,0.9)]',
      spinBtnCss: 'linear-gradient(90deg, #fde047 0%, #facc15 55%, #f59e0b 100%)',
      tabsWrap: 'border-yellow-400/35 bg-[#1c1917]/95',
      tabsPanel: 'border-yellow-400/50 bg-[#1c1917]/95',
      tabsNav: 'bg-[#09090b] border-yellow-400/30',
      tabsActive: 'bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 text-slate-950',
      flags: ['#facc15', '#27272a', '#fde047', '#f59e0b', '#fbbf24']
    }
  },
  spiderRedBlue: {
    card: {
      shell: 'border-red-400/85 bg-gradient-to-b from-[#991b1b] via-[#1e3a8a] to-[#090f29] hover:border-sky-300',
      bgCss: 'linear-gradient(180deg, #991b1b 0%, #1e3a8a 58%, #090f29 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(153,27,27,0.12) 0%, rgba(30,58,138,0.58) 48%, rgba(9,15,41,0.96) 88%)',
      borderHex: 'rgba(248, 113, 113, 0.92)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.9), 0 0 34px rgba(239,68,68,0.48)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.95), 0 0 50px rgba(59,130,246,0.78)',
      btnBgCss: 'linear-gradient(90deg, #ef4444 0%, #dc2626 45%, #2563eb 100%)',
      accentTextHex: '#fecaca',
      shimmer: 'via-sky-300/20',
      titleText: 'text-red-200',
      infoBox: 'border-blue-300/30 bg-[#090f29]/75',
      playBtn: 'border-red-200 text-white',
      circleBg: 'from-[#dc2626] via-[#1e3a8a] to-[#090f29]',
      circleGlow: 'from-red-400/30',
      waveRing: 'border-sky-300/90 shadow-[0_0_20px_rgba(239,68,68,0.85)]',
      pillIdle: 'bg-red-950/90 border-red-400/60 text-red-200',
      pillActive: 'bg-gradient-to-r from-red-500 to-blue-600 border-red-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#0b1333]',
      pageBgCss: '#0b1333',
      topBar: 'border-red-400/55 bg-[#1e293b]/95',
      backBtn: 'border-red-400/50 bg-[#172554] text-red-200 hover:bg-blue-950',
      titlePill: 'text-red-200 border-red-400/60 bg-black/55',
      cabinetOuter: 'bg-gradient-to-b from-[#991b1b] via-[#1e3a8a] to-[#172554] border-red-400/75 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_rgba(239,68,68,0.45)]',
      cabinetOuterCss: 'linear-gradient(180deg, #7f1d1d 0%, #1e3a8a 52%, #172554 100%)',
      cabinetInner: 'border-red-400/70 bg-gradient-to-b from-[#450a0a] via-[#172554] to-[#060b1f] shadow-[0_0_50px_rgba(59,130,246,0.38)]',
      cabinetInnerCss: 'linear-gradient(180deg, #450a0a 0%, #172554 55%, #060b1f 100%)',
      cabinetBorderHex: 'rgba(248, 113, 113, 0.85)',
      headerPanel: 'from-red-900/75 via-[#172554]/90 to-[#090f29] border-red-400/35',
      headerTitle: 'text-red-200',
      multBadge: 'border-sky-400/60 bg-blue-950/85 text-sky-200',
      reelFrame: 'border-red-400/45 bg-[#060b1f]',
      winBox: 'border-sky-400/90 bg-gradient-to-b from-red-950/65 via-[#1e3a8a] to-[#060b1f] shadow-[0_0_25px_rgba(59,130,246,0.38)]',
      winValue: 'text-red-200 drop-shadow-[0_0_12px_rgba(248,113,113,0.85)]',
      spinBtn: 'bg-gradient-to-r from-red-500 via-rose-500 to-blue-500 border-2 border-red-200 text-white shadow-[0_0_30px_rgba(239,68,68,0.85)]',
      spinBtnCss: 'linear-gradient(90deg, #ef4444 0%, #dc2626 50%, #3b82f6 100%)',
      tabsWrap: 'border-red-400/35 bg-[#172554]/90',
      tabsPanel: 'border-red-400/50 bg-[#172554]/95',
      tabsNav: 'bg-[#0b1333] border-red-400/30',
      tabsActive: 'bg-gradient-to-r from-red-500 via-rose-500 to-blue-500 text-white',
      flags: ['#ef4444', '#3b82f6', '#ffffff', '#dc2626', '#60a5fa']
    }
  },
  pantherObsidian: {
    card: {
      shell: 'border-purple-400/85 bg-gradient-to-b from-[#1f103d] via-[#110824] to-[#05020d] hover:border-purple-300',
      bgCss: 'linear-gradient(180deg, #1f103d 0%, #110824 55%, #05020d 100%)',
      backdropOverlayCss: 'linear-gradient(180deg, rgba(31,16,61,0.12) 0%, rgba(17,8,36,0.58) 45%, rgba(5,2,13,0.97) 86%)',
      borderHex: 'rgba(192, 132, 252, 0.92)',
      glowCss: '0 18px 40px -12px rgba(0,0,0,0.95), 0 0 34px rgba(168,85,247,0.5)',
      hoverGlowCss: '0 24px 45px -10px rgba(0,0,0,0.98), 0 0 54px rgba(192,132,252,0.82)',
      btnBgCss: 'linear-gradient(90deg, #a855f7 0%, #7e22ce 50%, #c084fc 100%)',
      accentTextHex: '#e9d5ff',
      shimmer: 'via-purple-300/25',
      titleText: 'text-purple-200',
      infoBox: 'border-purple-400/30 bg-[#05020d]/80',
      playBtn: 'border-purple-200 text-white',
      circleBg: 'from-[#3b0764] via-[#14072b] to-[#05020d]',
      circleGlow: 'from-purple-400/35',
      waveRing: 'border-purple-300/90 shadow-[0_0_20px_rgba(192,132,252,0.9)]',
      pillIdle: 'bg-purple-950/90 border-purple-400/60 text-purple-200',
      pillActive: 'bg-gradient-to-r from-purple-500 to-fuchsia-500 border-purple-100 text-white'
    },
    inner: {
      pageBg: 'bg-[#090314]',
      pageBgCss: '#090314',
      topBar: 'border-purple-400/50 bg-[#190933]/95',
      backBtn: 'border-purple-400/50 bg-[#120626] text-purple-200 hover:bg-purple-950',
      titlePill: 'text-purple-200 border-purple-400/60 bg-black/60',
      cabinetOuter: 'bg-gradient-to-b from-[#2e1065] via-[#14072b] to-[#090314] border-purple-400/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_45px_rgba(168,85,247,0.48)]',
      cabinetOuterCss: 'linear-gradient(180deg, #2e1065 0%, #14072b 52%, #090314 100%)',
      cabinetInner: 'border-purple-400/75 bg-gradient-to-b from-[#170930] via-[#0e051f] to-[#04010a] shadow-[0_0_50px_rgba(168,85,247,0.4)]',
      cabinetInnerCss: 'linear-gradient(180deg, #170930 0%, #0e051f 55%, #04010a 100%)',
      cabinetBorderHex: 'rgba(192, 132, 252, 0.88)',
      headerPanel: 'from-purple-950/80 via-[#120626]/90 to-[#06020e] border-purple-400/35',
      headerTitle: 'text-purple-200',
      multBadge: 'border-purple-400/60 bg-purple-950/85 text-purple-200',
      reelFrame: 'border-purple-400/45 bg-[#05020d]',
      winBox: 'border-purple-400/90 bg-gradient-to-b from-purple-950/70 via-[#1f0a40] to-[#05020d] shadow-[0_0_25px_rgba(192,132,252,0.4)]',
      winValue: 'text-purple-200 drop-shadow-[0_0_12px_rgba(192,132,252,0.9)]',
      spinBtn: 'bg-gradient-to-r from-purple-400 via-fuchsia-500 to-violet-500 border-2 border-purple-200 text-white shadow-[0_0_30px_rgba(168,85,247,0.9)]',
      spinBtnCss: 'linear-gradient(90deg, #c084fc 0%, #9333ea 55%, #a855f7 100%)',
      tabsWrap: 'border-purple-400/35 bg-[#16082e]/95',
      tabsPanel: 'border-purple-400/50 bg-[#16082e]/95',
      tabsNav: 'bg-[#090314] border-purple-400/30',
      tabsActive: 'bg-gradient-to-r from-purple-400 via-fuchsia-500 to-violet-500 text-white',
      flags: ['#c084fc', '#9333ea', '#e879f9', '#6366f1', '#f3e8ff']
    }
  }
};

const PALETTE_TILE_COLORS = {
  emeraldGold: { tileBg: '#032924', tileBg2: '#074f45' },
  crimsonPink: { tileBg: '#3b0718', tileBg2: '#6b0f2b' },
  sunsetOrange: { tileBg: '#431407', tileBg2: '#7c2d12' },
  sapphireCyan: { tileBg: '#06263d', tileBg2: '#0e4a6d' },
  violetNeon: { tileBg: '#17113b', tileBg2: '#2e1065' },
  jadeEmerald: { tileBg: '#02241b', tileBg2: '#064e3b' },
  rubyGold: { tileBg: '#2e0707', tileBg2: '#7f1d1d' },
  cobaltElectric: { tileBg: '#0c1840', tileBg2: '#1e3a8a' },
  magentaCyber: { tileBg: '#2b0330', tileBg2: '#701a75' },
  bumbleGold: { tileBg: '#18181b', tileBg2: '#422006' },
  spiderRedBlue: { tileBg: '#172554', tileBg2: '#7f1d1d' },
  pantherObsidian: { tileBg: '#0c041c', tileBg2: '#3b0764' }
};

const CORNER_SHAPES = ['circle', 'square', 'shield', 'hexagon', 'octagon', 'leaf'];
const BACKDROP_MODES_BY_CATEGORY = {
  Animals: ['rings', 'sunburst', 'hex-matrix'],
  Birds: ['wings', 'sunburst', 'rings'],
  'Mythic Gods': ['sunburst', 'hex-matrix', 'rings'],
  'Hero Legends': ['cyber-cubes', 'hex-matrix', 'rings'],
  'Mecha Bots': ['hex-matrix', 'cyber-cubes', 'rings'],
  'Cartoon Stars': ['rings', 'sunburst', 'hex-matrix'],
  'Card Games': ['card-suits', 'rings', 'sunburst']
};
const CABINET_BY_CATEGORY = {
  Animals: 'festive-arcade',
  Birds: 'sky-sanctuary',
  'Mythic Gods': 'temple-shrine',
  'Hero Legends': 'hero-command',
  'Mecha Bots': 'cyber-mecha',
  'Cartoon Stars': 'festive-arcade',
  'Card Games': 'royal-card-table'
};
const CARD_PATTERNS = ['royal-dots', 'diag-stripes', 'hex-grid', 'circuit-lines', 'sun-rays'];

function makeGame({
  id,
  tableCode,
  displayName,
  animal,
  animalName,
  category,
  gameType = 'Spin-Based',
  engineType = 'slot',
  cardGameKind = null,
  soundLabel,
  icon,
  badge,
  description,
  particles,
  paletteKey = 'emeraldGold',
  bgImage = null,
  cornerShape = null,
  backdropMode = null,
  cardPattern = null,
  cabinetStyle = null,
  symbols,
  symbolNames = null,
  payouts = [18, 12, 8, 6, 4]
}) {
  const num = Math.max(1, Number(String(tableCode || '').replace(/\D/g, '')) || 1);
  const resolvedCorner = cornerShape || CORNER_SHAPES[(num - 1) % CORNER_SHAPES.length];
  const catModes = BACKDROP_MODES_BY_CATEGORY[category] || ['rings'];
  const resolvedBackdrop =
    backdropMode || (gameType === 'Card-Based' ? 'card-suits' : catModes[(num - 1) % catModes.length]);
  const resolvedPattern =
    cardPattern || (gameType === 'Card-Based' ? 'card-suits' : CARD_PATTERNS[(num - 1) % CARD_PATTERNS.length]);
  const resolvedCabinet =
    cabinetStyle || (gameType === 'Card-Based' ? 'royal-card-table' : CABINET_BY_CATEGORY[category] || 'festive-arcade');

  const basePalette = THEME_PALETTES[paletteKey] || THEME_PALETTES.emeraldGold;
  const tilePair = PALETTE_TILE_COLORS[paletteKey] || PALETTE_TILE_COLORS.emeraldGold;
  const palette = {
    ...basePalette,
    card: {
      ...basePalette.card,
      tileBgHex: tilePair.tileBg,
      tileBg2Hex: tilePair.tileBg2
    }
  };
  const [s1, s2, s3, s4, s5] = symbols;
  const labels = symbolNames || symbols.map((sym) => sym.replace('_', ' '));
  const gridSize = GRID_5X5_IDS.has(id) ? 5 : 3;
  const layoutVariant =
    gridSize === 5
      ? 'mega-5x5'
      : gameType === 'Card-Based'
      ? 'card-royal'
      : category === 'Hero Legends' || category === 'Mecha Bots' || category === 'Cartoon Stars'
      ? 'cyber-hud'
      : 'temple-mult';

  return {
    id,
    tableCode,
    title: displayName,
    displayName,
    animal,
    animalName,
    category,
    gameType,
    engineType,
    cardGameKind,
    soundLabel,
    gridSize,
    layoutVariant,
    tagline:
      engineType === 'card-table'
        ? `Live 52-Card Deck · ${animalName}`
        : `${gridSize}×${gridSize} Reels · ${animalName} · ${gameType}`,
    genre: `${category} Arcade`,
    status: 'live',
    badge,
    icon,
    bgImage,
    particles,
    cornerShape: resolvedCorner,
    backdropMode: resolvedBackdrop,
    cardPattern: resolvedPattern,
    cabinetStyle: resolvedCabinet,
    accentBorder: 'border-amber-400/80',
    description,
    minBet: 1,
    maxBet: 100,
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
      { id: s1, label: labels[0] || s1.replace('_', ' '), payout: `${payouts[0]}×` },
      { id: s2, label: labels[1] || s2.replace('_', ' '), payout: `${payouts[1]}×` },
      { id: s3, label: labels[2] || s3.replace('_', ' '), payout: `${payouts[2]}×` },
      { id: s4, label: labels[3] || s4.replace('_', ' '), payout: `${payouts[3]}×` },
      { id: s5, label: labels[4] || s5.replace('_', ' '), payout: `${payouts[4]}×` },
      { id: 'A', label: 'Ace (A)', payout: '3×' },
      { id: 'K', label: 'King (K)', payout: '2×' },
      { id: 'Q', label: 'Queen (Q)', payout: '2×' }
    ],
    reelStrips: buildReelStrips([s1, s2, s3, s4, s5], gridSize)
  };
}

export const GAMES_CATALOG = [
  // --- 5 ANIMAL GAMES ---
  makeGame({
    id: 'pinata-wins', tableCode: 'TBL-01', displayName: '365 SLOTS Royale',
    animal: 'lion', animalName: 'Royal Lion', category: 'Animals',
    soundLabel: 'ROAR!', icon: '🦁', badge: 'LION EDITION', bgImage: '/animals/lion-card.jpg',
    cornerShape: 'circle', backdropMode: 'rings', cabinetStyle: 'festive-arcade',
    particles: ['✨', '👑', '🪙'], paletteKey: 'emeraldGold',
    description: 'Spin with the Royal Lion across 3×3 reels, 5 paylines, and golden multipliers.',
    symbols: ['SKULL', 'SOMBRERO', 'MARACAS', 'TACO', 'CHILI'],
    symbolNames: ['Fiesta Skull', 'Royal Sombrero', 'Gold Maracas', 'Crispy Taco', 'Hot Chili'], payouts: [15, 10, 8, 5, 4]
  }),
  makeGame({
    id: 'lucky-cat', tableCode: 'TBL-02', displayName: 'Lucky Cat Fortune',
    animal: 'cat', animalName: 'Lucky Cat', category: 'Animals',
    soundLabel: 'MEOW!', icon: '🐱', badge: 'CAT EDITION', bgImage: '/animals/cat-card.jpg',
    cornerShape: 'square', backdropMode: 'card-suits', cabinetStyle: 'royal-card-table',
    particles: ['🌸', '🐟', '🔔'], paletteKey: 'crimsonPink',
    description: 'Play with the Lucky Cat to match golden koi fish, bells, and crowns on 5 paylines.',
    symbols: ['CROWN', 'FISH', 'BELL', 'YARN', 'MILK'],
    symbolNames: ['Koban Crown', 'Lucky Koi', 'Shrine Bell', 'Sakura Yarn', 'Cream Dish'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'golden-dog', tableCode: 'TBL-03', displayName: 'Golden Dog Dash',
    animal: 'dog', animalName: 'Golden Pup', category: 'Animals',
    soundLabel: 'WOOF!', icon: '🐶', badge: 'DOG EDITION', bgImage: '/animals/dog-card.jpg',
    cornerShape: 'shield', backdropMode: 'sunburst', cabinetStyle: 'hero-command',
    particles: ['🦴', '🏆', '🐾'], paletteKey: 'sunsetOrange',
    description: 'Chase golden doghouse trophies, bones, collars, and tennis balls with Golden Pup.',
    symbols: ['TROPHY', 'BONE', 'PAW', 'COLLAR', 'BALL'],
    symbolNames: ['Bark Trophy', 'Golden Bone', 'Puppy Paw', 'Spike Collar', 'Fetch Ball'], payouts: [16, 11, 8, 5, 4]
  }),
  makeGame({
    id: 'royal-elephant', tableCode: 'TBL-04', displayName: 'Royal Elephant Crown',
    animal: 'elephant', animalName: 'Royal Elephant', category: 'Animals',
    soundLabel: 'PAWOO!', icon: '🐘', badge: 'ELEPHANT EDITION', bgImage: '/animals/elephant-card.jpg',
    cornerShape: 'hexagon', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['💧', '🪷', '💎'], paletteKey: 'sapphireCyan',
    description: 'March with the Royal Elephant for emerald jewels, sacred lotuses, and ivory tusks.',
    symbols: ['JEWEL', 'LOTUS', 'TUSK', 'DRUM', 'CROWN'],
    symbolNames: ['Palace Jewel', 'Sacred Lotus', 'Ivory Tusk', 'Royal Drum', 'Jaipur Crown'], payouts: [20, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'cyber-wolf', tableCode: 'TBL-05', displayName: 'Cyber Wolf Nights',
    animal: 'wolf', animalName: 'Cyber Wolf', category: 'Animals',
    soundLabel: 'AWOO!', icon: '🐺', badge: 'WOLF EDITION', bgImage: '/animals/wolf-card.jpg',
    cornerShape: 'octagon', backdropMode: 'cyber-cubes', cabinetStyle: 'cyber-mecha',
    particles: ['🌙', '❄️', '💎'], paletteKey: 'violetNeon',
    description: 'Howl at the full moon with the Silver Wolf to unlock crystal fangs and star rewards.',
    symbols: ['MOON', 'CRYSTAL', 'FANG', 'COMPASS', 'STAR'],
    symbolNames: ['Wolf Moon', 'Ice Crystal', 'Silver Fangs', 'Pack Compass', 'North Star'], payouts: [18, 12, 8, 6, 4]
  }),

  // --- 6 BIRD GAMES ---
  makeGame({
    id: 'sky-eagle', tableCode: 'TBL-06', displayName: 'Golden Eagle Soar',
    animal: 'bird-eagle', animalName: 'Golden Eagle', category: 'Birds',
    soundLabel: 'SCREECH!', icon: '🦅', badge: 'EAGLE EDITION', bgImage: '/characters/sky-eagle.jpg',
    cornerShape: 'shield', backdropMode: 'wings', cabinetStyle: 'sky-sanctuary',
    particles: ['🪶', '💨', '👑'], paletteKey: 'bumbleGold',
    description: 'Soar high with the Golden Eagle to capture sky wings, golden nests, and crowns.',
    symbols: ['WING', 'CROWN', 'FEATHER', 'COMPASS', 'NEST'],
    symbolNames: ['Eagle Wings', 'Sky Crown', 'Gold Feather', 'Wind Compass', 'Eyrie Nest'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'crimson-phoenix', tableCode: 'TBL-07', displayName: 'Crimson Phoenix Rise',
    animal: 'bird-phoenix', animalName: 'Crimson Phoenix', category: 'Birds',
    soundLabel: 'FLARE!', icon: '🔥', badge: 'PHOENIX EDITION', bgImage: '/characters/crimson-phoenix.jpg',
    cornerShape: 'octagon', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['🔥', '🪶', '✨'], paletteKey: 'rubyGold',
    description: 'Ignite the 3×3 reels with flaming phoenix wings, sun orbs, and rebirth gems.',
    symbols: ['FLAME', 'WING', 'FEATHER', 'SUN', 'JEWEL'],
    symbolNames: ['Rebirth Flame', 'Fire Wing', 'Ash Feather', 'Phoenix Sun', 'Ruby Crest'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'emerald-parrot', tableCode: 'TBL-08', displayName: 'Emerald Parrot Party',
    animal: 'bird-parrot', animalName: 'Emerald Parrot', category: 'Birds',
    soundLabel: 'SQUAWK!', icon: '🦜', badge: 'PARROT EDITION', bgImage: '/characters/emerald-parrot.jpg',
    cornerShape: 'leaf', backdropMode: 'wings', cabinetStyle: 'festive-arcade',
    particles: ['🦜', '🪶', '🪙'], paletteKey: 'jadeEmerald',
    description: 'Tropical jungle spins with the Emerald Parrot, bright plumes, and treasure bells.',
    symbols: ['PLUME', 'FEATHER', 'BELL', 'WING', 'NEST'],
    symbolNames: ['Jungle Plume', 'Green Feather', 'Ship Bell', 'Tropic Wing', 'Canopy Nest'], payouts: [16, 11, 8, 5, 4]
  }),
  makeGame({
    id: 'midnight-owl', tableCode: 'TBL-09', displayName: 'Midnight Owl Wisdom',
    animal: 'bird-owl', animalName: 'Midnight Owl', category: 'Birds',
    soundLabel: 'HOOT!', icon: '🦉', badge: 'OWL EDITION', bgImage: '/characters/midnight-owl.jpg',
    cornerShape: 'square', backdropMode: 'hex-matrix', cabinetStyle: 'sky-sanctuary',
    particles: ['🦉', '🌙', '⭐'], paletteKey: 'pantherObsidian',
    description: 'Spin under starlight with the Midnight Owl for moon crystals and ancient wings.',
    symbols: ['MOON', 'WING', 'CRYSTAL', 'FEATHER', 'STAR'],
    symbolNames: ['Night Moon', 'Silent Wing', 'Mystic Quartz', 'Owl Feather', 'North Star'], payouts: [18, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'sapphire-peacock', tableCode: 'TBL-10', displayName: 'Royal Peacock Plume',
    animal: 'bird-peacock', animalName: 'Royal Peacock', category: 'Birds',
    soundLabel: 'CHIRP!', icon: '🦚', badge: 'PEACOCK EDITION', bgImage: '/characters/sapphire-peacock.jpg',
    cornerShape: 'hexagon', backdropMode: 'wings', cabinetStyle: 'temple-shrine',
    particles: ['🦚', '💎', '🪷'], paletteKey: 'cobaltElectric',
    description: 'Fan the royal sapphire feathers with radiant lotuses, jewels, and crowns.',
    symbols: ['PLUME', 'JEWEL', 'LOTUS', 'FEATHER', 'CROWN'],
    symbolNames: ['Peacock Eye', 'Sapphire Gem', 'Palace Lotus', 'Silk Feather', 'Royal Crest'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'frost-falcon', tableCode: 'TBL-11', displayName: 'Frost Falcon Strike',
    animal: 'bird-falcon', animalName: 'Frost Falcon', category: 'Birds',
    soundLabel: 'KREE!', icon: '🪽', badge: 'FALCON EDITION', bgImage: '/characters/frost-falcon.jpg',
    cornerShape: 'circle', backdropMode: 'cyber-cubes', cabinetStyle: 'hero-command',
    particles: ['❄️', '🪽', '💎'], paletteKey: 'sapphireCyan',
    description: 'Diving arctic strikes across frost crystals, steel wings, and star compasses.',
    symbols: ['WING', 'CRYSTAL', 'STAR', 'FEATHER', 'COMPASS'],
    symbolNames: ['Falcon Wing', 'Ice Prism', 'Frost Star', 'Arctic Quill', 'Radar Dial'], payouts: [18, 12, 8, 5, 4]
  }),

  // --- 8 MYTHIC GOD GAMES ---
  makeGame({
    id: 'thunder-zeus', tableCode: 'TBL-12', displayName: 'Olympus Thunder King',
    animal: 'god-zeus', animalName: 'Thunder King', category: 'Mythic Gods',
    soundLabel: 'BOOM!', icon: '⚡', badge: 'ZEUS EDITION', bgImage: '/characters/thunder-zeus.jpg',
    cornerShape: 'hexagon', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['⚡', '👑', '🌩️'], paletteKey: 'cobaltElectric',
    description: 'Command sky bolts and Olympus laurel crowns across 5 active paylines.',
    symbols: ['BOLT', 'CROWN', 'HALO', 'WING', 'STAR'],
    symbolNames: ['Master Bolt', 'Olympus Crown', 'Golden Halo', 'Hermes Wing', 'Sky Star'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'sun-ra', tableCode: 'TBL-13', displayName: 'Solar Ra Dynasty',
    animal: 'god-ra', animalName: 'Solar Ra', category: 'Mythic Gods',
    soundLabel: 'RADIANCE!', icon: '☀️', badge: 'SOLAR EDITION', bgImage: '/characters/sun-ra.jpg',
    cornerShape: 'square', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['☀️', '👑', '✨'], paletteKey: 'bumbleGold',
    description: 'Ancient Egyptian sun dynasty packed with solar discs, jewels, and pharaoh crowns.',
    symbols: ['SUN', 'CROWN', 'JEWEL', 'CHAKRA', 'FLAME'],
    symbolNames: ['Solar Disc', 'Pharaoh Crown', 'Nile Gem', 'Sun Wheel', 'Sacred Flame'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'trident-poseidon', tableCode: 'TBL-14', displayName: 'Ocean Trident Lord',
    animal: 'god-poseidon', animalName: 'Ocean Lord', category: 'Mythic Gods',
    soundLabel: 'SPLASH!', icon: '🔱', badge: 'OCEAN EDITION', bgImage: '/characters/trident-poseidon.jpg',
    cornerShape: 'shield', backdropMode: 'rings', cabinetStyle: 'sky-sanctuary',
    particles: ['🔱', '🌊', '💎'], paletteKey: 'sapphireCyan',
    description: 'Dive for Atlantis riches with glowing tridents, sea crystals, and deep gems.',
    symbols: ['TRIDENT', 'JEWEL', 'CRYSTAL', 'CROWN', 'COMPASS'],
    symbolNames: ['Sea Trident', 'Pearl Jewel', 'Abyss Shard', 'Coral Crown', 'Tide Compass'], payouts: [20, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'chakra-hanuman', tableCode: 'TBL-15', displayName: 'Mighty Bajrang Power',
    animal: 'god-bajrang', animalName: 'Mighty Bajrang', category: 'Mythic Gods',
    soundLabel: 'JAI HO!', icon: '☸️', badge: 'BAJRANG EDITION', bgImage: '/characters/chakra-hanuman.jpg',
    cornerShape: 'octagon', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['☸️', '🔥', '👑'], paletteKey: 'sunsetOrange',
    description: 'Unleash golden devotion with sacred chakras, sun rays, drums, and crowns.',
    symbols: ['CHAKRA', 'SUN', 'FLAME', 'DRUM', 'CROWN'],
    symbolNames: ['Sacred Chakra', 'Mighty Sun', 'Bhakti Flame', 'War Drum', 'Gada Crown'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'flute-krishna', tableCode: 'TBL-16', displayName: 'Divine Lotus Realm',
    animal: 'god-lotus', animalName: 'Lotus Deity', category: 'Mythic Gods',
    soundLabel: 'CHIME!', icon: '🪷', badge: 'LOTUS EDITION', bgImage: '/characters/flute-krishna.jpg',
    cornerShape: 'leaf', backdropMode: 'wings', cabinetStyle: 'sky-sanctuary',
    particles: ['🪷', '🦚', '✨'], paletteKey: 'jadeEmerald',
    description: 'Serene fortune spins adorned with peacock plumes, sacred lotuses, and temple bells.',
    symbols: ['LOTUS', 'PLUME', 'HALO', 'CHAKRA', 'BELL'],
    symbolNames: ['Blue Lotus', 'Mor Pankh', 'Divine Halo', 'Sudarshan', 'Temple Bell'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'asgard-thor', tableCode: 'TBL-17', displayName: 'Valhalla Hammer Clash',
    animal: 'god-thor', animalName: 'Valhalla Thor', category: 'Mythic Gods',
    soundLabel: 'THUNDER!', icon: '🔨', badge: 'THOR EDITION',
    cornerShape: 'square', backdropMode: 'cyber-cubes', cabinetStyle: 'hero-command',
    particles: ['🔨', '⚡', '🛡️'], paletteKey: 'cobaltElectric',
    description: 'Strike the Viking anvil with Mjolnir hammers, storm bolts, and Norse shields.',
    symbols: ['HAMMER', 'BOLT', 'SHIELD', 'CROWN', 'STAR'],
    symbolNames: ['Mjolnir Hammer', 'Storm Bolt', 'Viking Shield', 'Asgard Crown', 'Bifrost Star'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'anubis-vault', tableCode: 'TBL-18', displayName: 'Golden Anubis Tomb',
    animal: 'god-anubis', animalName: 'Golden Anubis', category: 'Mythic Gods', gameType: 'Card-Based',
    soundLabel: 'HOWL!', icon: '🐺', badge: 'CARD & SPIN',
    cornerShape: 'octagon', backdropMode: 'card-suits', cabinetStyle: 'royal-card-table',
    particles: ['♠️', '👑', '✨'], paletteKey: 'emeraldGold',
    description: 'Unlock Pharaoh card-spin vaults combining royal spades, hearts, and gold crowns.',
    symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'],
    symbolNames: ['Anubis Joker', 'Royal Spade', 'Scarab Heart', 'Tomb Diamond', 'Dynasty Club'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'fire-agni', tableCode: 'TBL-19', displayName: 'Blazing Agni Flame',
    animal: 'god-agni', animalName: 'Blazing Agni', category: 'Mythic Gods',
    soundLabel: 'BLAZE!', icon: '🔥', badge: 'AGNI EDITION',
    cornerShape: 'circle', backdropMode: 'sunburst', cabinetStyle: 'festive-arcade',
    particles: ['🔥', '☀️', '🪙'], paletteKey: 'rubyGold',
    description: 'Sacred wildfire multipliers blazed with sun halos, flames, and golden chalices.',
    symbols: ['FLAME', 'SUN', 'HALO', 'TROPHY', 'CHILI'],
    symbolNames: ['Vedic Flame', 'Agni Sun', 'Fire Halo', 'Gold Chalice', 'Ember Spark'], payouts: [19, 13, 9, 6, 4]
  }),

  // --- 8 HERO LEGENDS ---
  makeGame({
    id: 'iron-titan', tableCode: 'TBL-20', displayName: 'Iron Reactor MK-7',
    animal: 'hero-iron', animalName: 'Iron Reactor', category: 'Hero Legends',
    soundLabel: 'BLAST!', icon: '🛡️', badge: 'HERO TECH',
    cornerShape: 'octagon', backdropMode: 'cyber-cubes', cabinetStyle: 'hero-command',
    particles: ['💠', '🚀', '⚡'], paletteKey: 'rubyGold',
    description: 'Power up the Mark-7 arc reactor across repulsor blasters and titanium armor.',
    symbols: ['REACTOR', 'BLASTER', 'SHIELD', 'CYBER', 'JET'],
    symbolNames: ['Arc Reactor', 'Repulsor Beam', 'MK-7 Mask', 'Stark Core', 'Flight Wing'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'spider-striker', tableCode: 'TBL-21', displayName: 'Web Striker Nights',
    animal: 'hero-spider', animalName: 'Web Striker', category: 'Hero Legends', gameType: 'Card-Based',
    soundLabel: 'THWIP!', icon: '🕸️', badge: 'CARD HERO',
    cornerShape: 'square', backdropMode: 'card-suits', cabinetStyle: 'royal-card-table',
    particles: ['🕸️', '♥️', '♠️'], paletteKey: 'spiderRedBlue',
    description: 'Swing across skyline rooftops collecting spider webs, wild jokers, and suit cards.',
    symbols: ['WEB', 'JOKER', 'SPADE', 'HEART', 'STAR'],
    symbolNames: ['Web Emblem', 'Hero Joker', 'Skyline Spade', 'Crimson Heart', 'Sense Star'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'panther-king', tableCode: 'TBL-22', displayName: 'Vibranium Shadow King',
    animal: 'hero-panther', animalName: 'Shadow Panther', category: 'Hero Legends',
    soundLabel: 'CLAW!', icon: '🐾', badge: 'WAKANDA ROYALE',
    cornerShape: 'shield', backdropMode: 'hex-matrix', cabinetStyle: 'hero-command',
    particles: ['🐾', '💎', '👑'], paletteKey: 'pantherObsidian',
    description: 'Hidden kingdom riches glowing with vibranium claws, kinetic crystals, and crowns.',
    symbols: ['CLAW', 'JEWEL', 'CRYSTAL', 'CROWN', 'PAW'],
    symbolNames: ['Vibranium Claw', 'Wakanda Gem', 'Kinetic Shard', 'King Crown', 'Panther Crest'], payouts: [20, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'emerald-smash', tableCode: 'TBL-23', displayName: 'Gamma Titan Smash',
    animal: 'hero-gamma', animalName: 'Gamma Titan', category: 'Hero Legends',
    soundLabel: 'SMASH!', icon: '💚', badge: 'GAMMA EDITION',
    cornerShape: 'square', backdropMode: 'cyber-cubes', cabinetStyle: 'cyber-mecha',
    particles: ['💚', '⚡', '✊'], paletteKey: 'jadeEmerald',
    description: 'Smash through reels with gamma gauntlets, atomic cores, and heavyweight belts.',
    symbols: ['GAUNTLET', 'CYBER', 'TROPHY', 'BOLT', 'JEWEL'],
    symbolNames: ['Smash Fist', 'Gamma Core', 'Titan Belt', 'Shockwave', 'Isotope Gem'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'star-shield', tableCode: 'TBL-24', displayName: 'Shield Sentinel Valor',
    animal: 'hero-shield', animalName: 'Shield Valor', category: 'Hero Legends', gameType: 'Card-Based',
    soundLabel: 'CLANG!', icon: '⭐', badge: 'CARD SENTINEL',
    cornerShape: 'shield', backdropMode: 'card-suits', cabinetStyle: 'royal-card-table',
    particles: ['🛡️', '♦️', '⭐'], paletteKey: 'cobaltElectric',
    description: 'Defend the star vault matching vibranium shields, liberty diamonds, and jokers.',
    symbols: ['SHIELD', 'STAR', 'CARD_DIAMOND', 'CLUB', 'JOKER'],
    symbolNames: ['Star Shield', 'Valor Star', 'Liberty Diamond', 'Squad Club', 'Captain Joker'], payouts: [18, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'mystic-sorcerer', tableCode: 'TBL-25', displayName: 'Mystic Portal Sorcerer',
    animal: 'hero-mystic', animalName: 'Portal Mystic', category: 'Hero Legends',
    soundLabel: 'WARP!', icon: '🌀', badge: 'MYSTIC EDITION',
    cornerShape: 'hexagon', backdropMode: 'sunburst', cabinetStyle: 'temple-shrine',
    particles: ['🌀', '✨', '🔮'], paletteKey: 'violetNeon',
    description: 'Bend time portals across spinning 3×3 sanctum symbols and arcane moons.',
    symbols: ['PORTAL', 'HEX', 'MOON', 'CRYSTAL', 'COMPASS'],
    symbolNames: ['Sling Portal', 'Time Relic', 'Astral Moon', 'Mirror Shard', 'Sanctum Seal'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'scarlet-witchcraft', tableCode: 'TBL-26', displayName: 'Scarlet Chaos Nova',
    animal: 'hero-chaos', animalName: 'Scarlet Nova', category: 'Hero Legends',
    soundLabel: 'HEX!', icon: '🔮', badge: 'CHAOS EDITION',
    cornerShape: 'leaf', backdropMode: 'rings', cabinetStyle: 'temple-shrine',
    particles: ['🔮', '♥️', '✨'], paletteKey: 'crimsonPink',
    description: 'Cast crimson chaos orbs over enchanted crowns, soul hearts, and hex portals.',
    symbols: ['HEX', 'PORTAL', 'FLAME', 'HEART', 'CROWN'],
    symbolNames: ['Hex Orb', 'Chaos Rift', 'Crimson Flare', 'Soul Heart', 'Scarlet Crown'], payouts: [19, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'cosmic-blaze', tableCode: 'TBL-27', displayName: 'Cosmic Photon Captain',
    animal: 'hero-cosmic', animalName: 'Cosmic Captain', category: 'Hero Legends',
    soundLabel: 'NOVA!', icon: '🌟', badge: 'COSMIC EDITION',
    cornerShape: 'circle', backdropMode: 'wings', cabinetStyle: 'sky-sanctuary',
    particles: ['🌟', '⚡', '✨'], paletteKey: 'sunsetOrange',
    description: 'Hyperlight galaxy jackpots powered by supernova stars, wings, and photon cores.',
    symbols: ['SUN', 'STAR', 'BOLT', 'WING', 'REACTOR'],
    symbolNames: ['Binary Sun', 'Photon Star', 'Warp Bolt', 'Star Wing', 'Cosmic Core'], payouts: [20, 13, 9, 6, 4]
  }),

  // --- 3 MECHA TRANSFORMERS + 5 CARTOON STARS ---
  makeGame({
    id: 'prime-bot', tableCode: 'TBL-28', displayName: 'Optimus Cyber Prime',
    animal: 'mecha-prime', animalName: 'Cyber Prime', category: 'Mecha Bots',
    soundLabel: 'ROLL OUT!', icon: '🤖', badge: 'PRIME MECHA',
    cornerShape: 'octagon', backdropMode: 'cyber-cubes', cabinetStyle: 'cyber-mecha',
    particles: ['🤖', '⚙️', '💠'], paletteKey: 'spiderRedBlue',
    description: 'Transform the 3×3 matrix core with Cyber Prime, ion cannons, and energon gears.',
    symbols: ['MATRIX', 'REACTOR', 'CYBER', 'SHIELD', 'GEAR'],
    symbolNames: ['Leadership Matrix', 'Ion Core', 'Energon Cell', 'Prime Shield', 'Autobot Gear'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'bee-striker', tableCode: 'TBL-29', displayName: 'Volt Bee Racer',
    animal: 'mecha-bee', animalName: 'Volt Racer', category: 'Mecha Bots',
    soundLabel: 'BZZT!', icon: '🐝', badge: 'TURBO BOT',
    cornerShape: 'square', backdropMode: 'hex-matrix', cabinetStyle: 'hero-command',
    particles: ['⚡', '⚙️', '🏎️'], paletteKey: 'bumbleGold',
    description: 'High-speed yellow scout spins fueled by stinger bolts, turbo wheels, and cups.',
    symbols: ['BOLT', 'GEAR', 'CYBER', 'STAR', 'TROPHY'],
    symbolNames: ['Stinger Bolt', 'Turbo Wheel', 'Nitro Cell', 'Rally Star', 'Piston Cup'], payouts: [18, 12, 9, 6, 4]
  }),
  makeGame({
    id: 'ben10-omnitrix', tableCode: 'TBL-30', displayName: 'Ben 10 Omnitrix Spin',
    animal: 'cartoon-ben10', animalName: 'Alien Omnitrix', category: 'Cartoon Stars',
    soundLabel: 'HERO TIME!', icon: '⌚', badge: 'OMNITRIX EDITION',
    cornerShape: 'octagon', backdropMode: 'hex-matrix', cabinetStyle: 'hero-command',
    particles: ['⌚', '👽', '💚'], paletteKey: 'jadeEmerald',
    description: 'Dial the alien Omnitrix across Heatblast flames, Diamond crystals, and Four Arms.',
    symbols: ['OMNITRIX', 'FLAME', 'CRYSTAL', 'GAUNTLET', 'BOLT'],
    symbolNames: ['Omnitrix Dial', 'Heatblast Fire', 'Diamondhead', 'Four Arms Fist', 'XLR8 Bolt'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'dino-mecha', tableCode: 'TBL-31', displayName: 'Rex Mecha Grimlock',
    animal: 'mecha-dino', animalName: 'Rex Mecha', category: 'Mecha Bots',
    soundLabel: 'STOMP!', icon: '🦖', badge: 'DINO BOT',
    cornerShape: 'shield', backdropMode: 'sunburst', cabinetStyle: 'cyber-mecha',
    particles: ['🦖', '🔥', '⚙️'], paletteKey: 'rubyGold',
    description: 'Prehistoric steel jaws chomp fiery multipliers, fangs, and gold trophies.',
    symbols: ['FLAME', 'FANG', 'GEAR', 'TROPHY', 'MATRIX'],
    symbolNames: ['Rex Fire', 'Steel Fangs', 'Heavy Gear', 'Arena Cup', 'Dino Matrix'], payouts: [19, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'chhota-bheem', tableCode: 'TBL-32', displayName: 'Chhota Bheem Laddoo',
    animal: 'cartoon-bheem', animalName: 'Chhota Bheem', category: 'Cartoon Stars',
    soundLabel: 'SHAKTI!', icon: '🟠', badge: 'DHOLAKPUR HERO',
    cornerShape: 'shield', backdropMode: 'sunburst', cabinetStyle: 'festive-arcade',
    particles: ['🟠', '🪔', '👑'], paletteKey: 'sunsetOrange',
    description: 'Defend Dholakpur spinning golden Laddoos, mighty Gada maces, and palace crowns.',
    symbols: ['LADDOO', 'GADA', 'CROWN', 'DRUM', 'TROPHY'],
    symbolNames: ['Motichoor Laddoo', 'Bheem Gada', 'Royal Crown', 'Dholakpur Dhol', 'Champion Cup'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'dora-pocket', tableCode: 'TBL-33', displayName: 'Robo Pocket Gadget',
    animal: 'cartoon-robo', animalName: 'Pocket Bot', category: 'Cartoon Stars',
    soundLabel: 'GADGET!', icon: '🔔', badge: 'GADGET CAT',
    cornerShape: 'circle', backdropMode: 'rings', cabinetStyle: 'sky-sanctuary',
    particles: ['🔔', '🚁', '🥞'], paletteKey: 'sapphireCyan',
    description: 'Pull future gadgets from the 4D pocket with Dorayaki sweets, Copters, and Doors.',
    symbols: ['BELL', 'DORAYAKI', 'COPTER', 'DOOR', 'STAR'],
    symbolNames: ['Golden Bell', 'Dorayaki Cake', 'Bamboo Copter', 'Anywhere Door', 'Gadget Star'], payouts: [19, 13, 9, 6, 4]
  }),
  makeGame({
    id: 'spark-pika', tableCode: 'TBL-34', displayName: 'Spark Pika Volt',
    animal: 'cartoon-pika', animalName: 'Spark Pika', category: 'Cartoon Stars', gameType: 'Card-Based',
    soundLabel: 'PIKAAA!', icon: '⚡', badge: 'CARD SPARK',
    cornerShape: 'square', backdropMode: 'card-suits', cabinetStyle: 'royal-card-table',
    particles: ['⚡', '♦️', '✨'], paletteKey: 'bumbleGold',
    description: 'Charge 100,000 Volts across capture orbs, thunder bolts, and lucky suit cards.',
    symbols: ['ORB', 'BOLT', 'STAR', 'CARD_DIAMOND', 'HEART'],
    symbolNames: ['Capture Orb', 'Volt Tail', 'Swift Star', 'Thunder Diamond', 'Spark Heart'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'motu-samosa', tableCode: 'TBL-35', displayName: 'Motu Samosa Dash',
    animal: 'cartoon-motu', animalName: 'Motu Samosa', category: 'Cartoon Stars',
    soundLabel: 'SAMOSA!', icon: '🥟', badge: 'FURFURI EDITION',
    cornerShape: 'leaf', backdropMode: 'rings', cabinetStyle: 'festive-arcade',
    particles: ['🥟', '☕', '🪙'], paletteKey: 'rubyGold',
    description: 'Power up with hot crispy Samosas, masala chai, and Furfuri Nagar jackpots.',
    symbols: ['SAMOSA', 'CHAI', 'BADGE', 'TROPHY', 'BELL'],
    symbolNames: ['Hot Samosa', 'Masala Chai', 'Chingum Star', 'Furfuri Cup', 'Cycle Bell'], payouts: [20, 13, 9, 6, 4]
  }),
  // --- 15 INTERACTIVE CARD TABLE GAMES (50 TOTAL) ---
  makeGame({
    id: 'andar-bahar', tableCode: 'TBL-36', displayName: 'Andar Bahar Royale',
    animal: 'lion', animalName: 'Andar Bahar', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'andar-bahar', soundLabel: 'DEAL!',
    icon: '🃏', badge: 'LIVE CARDS', bgImage: '/567slots/08Ander-Bahar.png',
    particles: ['🃏', '♠️', '🪙'], paletteKey: 'emeraldGold',
    description: 'Pick Andar or Bahar, reveal the center Joker, and watch alternating cards land the match.',
    symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 5, 3]
  }),
  makeGame({
    id: 'teen-patti', tableCode: 'TBL-37', displayName: 'Teen Patti 3-Card',
    animal: 'lion', animalName: 'Teen Patti', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'teen-patti', soundLabel: 'TRAIL!',
    icon: '🂡', badge: '3-CARD PRO', bgImage: '/567slots/02Teenpatti.png',
    particles: ['♠️', '♥️', '👑'], paletteKey: 'crimsonPink',
    description: 'Beat the dealer across 3-card Teen Patti hands from Pair up to Pure Sequence and Trail.',
    symbols: ['JOKER', 'CROWN', 'SPADE', 'HEART', 'CARD_DIAMOND'], payouts: [20, 15, 10, 6, 4]
  }),
  makeGame({
    id: 'dragon-tiger', tableCode: 'TBL-38', displayName: 'Dragon Tiger Clash',
    animal: 'lion', animalName: 'Dragon Tiger', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'dragon-tiger', soundLabel: 'ROAR!',
    icon: '🐉', badge: 'FAST DUEL', bgImage: '/567slots/07Dragon-Tiger.png',
    particles: ['🐉', '🐯', '🔥'], paletteKey: 'rubyGold',
    description: 'Choose Dragon, Tiger, or Tie (8x) in a lightning-fast high-card duel.',
    symbols: ['FLAME', 'CLAW', 'SPADE', 'HEART', 'CLUB'], payouts: [20, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'poker-kingdom', tableCode: 'TBL-39', displayName: 'Poker Kingdom',
    animal: 'lion', animalName: 'Poker King', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'poker-kingdom', soundLabel: 'ROYAL!',
    icon: '👑', badge: 'HOLD & DRAW', bgImage: '/567slots/03Texas-Poker.png',
    particles: ['♠️', '♦️', '👑'], paletteKey: 'emeraldGold',
    description: 'Deal 5 cards, lock your best holds, and draw for Flush, Full House, or 100x Royal Flush.',
    symbols: ['CROWN', 'JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND'], payouts: [25, 15, 10, 6, 4]
  }),
  makeGame({
    id: 'seven-up-down', tableCode: 'TBL-40', displayName: '7 Up Down Cards',
    animal: 'cat', animalName: 'Lucky 7 Cards', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'seven-up-down', soundLabel: 'LUCKY 7!',
    icon: '7️⃣', badge: '11× LUCKY 7', bgImage: '/567slots/09-up-down.png',
    particles: ['7️⃣', '♣️', '🪙'], paletteKey: 'sapphireCyan',
    description: 'Predict Below 7, Exact 7 (11x), or Above 7 on an instant 52-card draw.',
    symbols: ['STAR', 'HEART', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [18, 12, 8, 5, 3]
  }),
  makeGame({
    id: 'royal-rummy', tableCode: 'TBL-41', displayName: 'Royal Rummy 3-Card',
    animal: 'dog', animalName: 'Rummy Master', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'teen-patti', soundLabel: 'DECLARE!',
    icon: '♥️', badge: 'RUMMY TABLE', bgImage: '/567slots/01Rummy.png',
    particles: ['♥️', '♠️', '✨'], paletteKey: 'sunsetOrange',
    description: 'Form pure sequences and trios faster than the house in Royal Rummy 3-Card showdown.',
    symbols: ['JOKER', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 14, 9, 6, 4]
  }),
  makeGame({
    id: 'blackjack-21', tableCode: 'TBL-42', displayName: 'Blackjack 21 VIP',
    animal: 'god-zeus', animalName: 'Olympus 21', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'blackjack-21', soundLabel: '21!',
    icon: '♠️', badge: 'HIT / STAND', bgImage: '/characters/thunder-zeus.jpg',
    particles: ['♠️', '⚡', '🪙'], paletteKey: 'cobaltElectric',
    description: 'Hit, Stand, or Double Down to beat the dealer as close to 21 without busting.',
    symbols: ['SPADE', 'JOKER', 'CROWN', 'HEART', 'CARD_DIAMOND'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'baccarat-royale', tableCode: 'TBL-43', displayName: 'Baccarat Royale',
    animal: 'cat', animalName: 'Velvet Cat', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'baccarat-royale', soundLabel: 'NATURAL 9!',
    icon: '♦️', badge: 'VIP FELT', bgImage: '/animals/cat-card.jpg',
    particles: ['♦️', '👑', '✨'], paletteKey: 'crimsonPink',
    description: 'Back Player, Banker, or Tie (8x) in classic Punto Banco card scoring to 9.',
    symbols: ['CROWN', 'HEART', 'CARD_DIAMOND', 'SPADE', 'CLUB'], payouts: [18, 12, 8, 5, 3]
  }),
  makeGame({
    id: 'bajrang-teen-patti', tableCode: 'TBL-44', displayName: 'Bajrang Teen Patti',
    animal: 'god-bajrang', animalName: 'Bajrang', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'teen-patti', soundLabel: 'JAI!',
    icon: '🕉️', badge: '3-CARD CLASH', bgImage: '/characters/chakra-hanuman.jpg',
    particles: ['🕉️', '♠️', '🔥'], paletteKey: 'sunsetOrange',
    description: 'Sacred Teen Patti 3-card duel with Bajrang Trail and Sequence multipliers.',
    symbols: ['CHAKRA', 'JOKER', 'CROWN', 'SPADE', 'HEART'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'lion-poker-club', tableCode: 'TBL-45', displayName: 'Lion Poker Club',
    animal: 'lion', animalName: 'Royal Lion', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'poker-kingdom', soundLabel: 'ROAR!',
    icon: '🦁', badge: '5-CARD CLUB', bgImage: '/animals/lion-card.jpg',
    particles: ['🦁', '♠️', '🪙'], paletteKey: 'emeraldGold',
    description: 'Step into the Royal Lion VIP club for 5-Card Hold & Draw poker jackpots.',
    symbols: ['CROWN', 'JOKER', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [24, 15, 10, 6, 4]
  }),
  makeGame({
    id: 'bheem-andar-bahar', tableCode: 'TBL-46', displayName: 'Bheem Andar Bahar',
    animal: 'cartoon-bheem', animalName: 'Chhota Bheem', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'andar-bahar', soundLabel: 'SHAKTI!',
    icon: '🟠', badge: 'FAST CARDS',
    particles: ['🟠', '🃏', '🪙'], paletteKey: 'sunsetOrange',
    description: 'Play Andar Bahar with Chhota Bheem—call the side before the matching card drops.',
    symbols: ['LADDOO', 'JOKER', 'SPADE', 'HEART', 'CLUB'], payouts: [20, 12, 8, 5, 3]
  }),
  makeGame({
    id: 'wolf-dragon-tiger', tableCode: 'TBL-47', displayName: 'Wolf Dragon Tiger',
    animal: 'wolf', animalName: 'Cyber Wolf', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'dragon-tiger', soundLabel: 'AWOO!',
    icon: '🐺', badge: 'NIGHT DUEL', bgImage: '/animals/wolf-card.jpg',
    particles: ['🐺', '♠️', '❄️'], paletteKey: 'violetNeon',
    description: 'Moonlit Dragon Tiger card duel featuring crisp neon flip reveals and 8x Tie payouts.',
    symbols: ['FANG', 'MOON', 'SPADE', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 6, 4]
  }),
  makeGame({
    id: 'domino-hi-lo', tableCode: 'TBL-48', displayName: 'Domino Hi-Lo Flip',
    animal: 'dog', animalName: 'Domino Pup', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'seven-up-down', soundLabel: 'FLIP!',
    icon: '🎴', badge: 'HI-LO DECK', bgImage: '/567slots/04Domino.png',
    particles: ['🎴', '♣️', '⭐'], paletteKey: 'jadeEmerald',
    description: 'High-speed Under 7, Lucky 7, or Over 7 card flips with golden multipliers.',
    symbols: ['STAR', 'CARD_DIAMOND', 'CLUB', 'SPADE', 'HEART'], payouts: [18, 12, 8, 5, 3]
  }),
  makeGame({
    id: 'iron-blackjack', tableCode: 'TBL-49', displayName: 'Iron Tech 21 Cards',
    animal: 'hero-iron', animalName: 'Iron Reactor', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'blackjack-21', soundLabel: 'POWER!',
    icon: '🤖', badge: 'CYBER 21',
    particles: ['🤖', '♠️', '⚡'], paletteKey: 'rubyGold',
    description: 'Stark-style Blackjack 21 felt console with Hit, Stand, and Double Down.',
    symbols: ['REACTOR', 'SPADE', 'JOKER', 'HEART', 'CARD_DIAMOND'], payouts: [20, 14, 10, 6, 4]
  }),
  makeGame({
    id: 'ben10-baccarat', tableCode: 'TBL-50', displayName: 'Omnitrix Baccarat',
    animal: 'cartoon-ben10', animalName: 'Ben 10 Hero', category: 'Card Games', gameType: 'Card-Based',
    engineType: 'card-table', cardGameKind: 'baccarat-royale', soundLabel: 'HERO TIME!',
    icon: '⌚', badge: 'OMNI CARDS',
    particles: ['⌚', '♦️', '💚'], paletteKey: 'jadeEmerald',
    description: 'Pick Player, Banker, or Tie in alien-powered 9-point Baccarat.',
    symbols: ['OMNITRIX', 'SPADE', 'HEART', 'CARD_DIAMOND', 'CLUB'], payouts: [20, 12, 8, 5, 3]
  })
];

export const GAME_CATEGORIES = ['All', 'Card-Based', 'Animals', 'Birds', 'Mythic Gods', 'Hero Legends', 'Mecha Bots', 'Cartoon Stars'];

export function getGameById(id) {
  return GAMES_CATALOG.find((g) => g.id === id) || GAMES_CATALOG[0];
}
